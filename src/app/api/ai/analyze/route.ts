import { NextRequest, NextResponse } from 'next/server';
import { analyzeCV } from '@/lib/gemini';
import { getCurrentUser } from '@/lib/auth';

export async function POST(request: NextRequest) {
    try {
        const user = await getCurrentUser();
        if (!user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const body = await request.json();
        const { cvData, userRequest } = body;

        if (!cvData) {
            return NextResponse.json({ error: 'CV data is required' }, { status: 400 });
        }

        const analysis = await analyzeCV(cvData, userRequest);

        return NextResponse.json(analysis);
    } catch (error) {
        console.error('AI Analyze error:', error);
        return NextResponse.json(
            { error: 'Failed to analyze CV' },
            { status: 500 }
        );
    }
}
