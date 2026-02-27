import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';

export async function GET() {
    try {
        const user = await getCurrentUser();
        if (!user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const resumes = await prisma.resume.findMany({
            where: { userId: user.userId },
            include: { template: true },
            orderBy: { updatedAt: 'desc' },
        });

        return NextResponse.json(resumes);
    } catch (error) {
        console.error('Fetch resumes error:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}

export async function POST(request: NextRequest) {
    try {
        const user = await getCurrentUser();
        if (!user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const body = await request.json();
        const { name, templateId, content, atsScore } = body;

        if (!templateId) {
            return NextResponse.json({ error: 'Template ID is required' }, { status: 400 });
        }

        const resume = await prisma.resume.create({
            data: {
                userId: user.userId,
                templateId,
                name: name || 'Untitled Resume',
                content: JSON.stringify(content || {}),
                atsScore: atsScore || null,
            },
        });

        return NextResponse.json(resume, { status: 201 });
    } catch (error) {
        console.error('Create resume error:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
