import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
    try {
        const templates = await prisma.template.findMany({
            where: { isActive: true },
            orderBy: { createdAt: 'desc' },
        });

        // Parse JSON strings back to objects
        const formattedTemplates = templates.map((template: any) => ({
            ...template,
            colors: JSON.parse(template.colors),
            features: JSON.parse(template.features),
            targetAudience: JSON.parse(template.targetAudience),
        }));

        return NextResponse.json(formattedTemplates);
    } catch (error) {
        console.error('Fetch templates error:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
