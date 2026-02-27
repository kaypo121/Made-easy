import { NextRequest, NextResponse } from 'next/server';
import { generateCVSection } from '@/lib/gemini';
import { getCurrentUser } from '@/lib/auth';

export async function POST(request: NextRequest) {
    try {
        const user = await getCurrentUser();
        if (!user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const body = await request.json();
        const { section, context, industry } = body;

        if (!section || !context) {
            return NextResponse.json({ error: 'Section and context are required' }, { status: 400 });
        }

        const content = await generateCVSection(section, context, industry);

        return NextResponse.json({ content });
    } catch (error) {
        console.error('AI Generate error:', error);
        return NextResponse.json(
            { error: 'Failed to generate content' },
            { status: 500 }
        );
    }
}
