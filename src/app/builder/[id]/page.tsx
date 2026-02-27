import React from 'react';
import { ResumeEditor } from '@/components/ResumeEditor';
import prisma from '@/lib/prisma';
import { getCurrentUser } from '@/lib/auth';
import { redirect } from 'next/navigation';

export default async function BuilderPage({
    params,
    searchParams,
}: {
    params: { id: string };
    searchParams: { template?: string };
}) {
    const user = await getCurrentUser();
    if (!user) {
        redirect('/login?callbackUrl=/builder/' + params.id);
    }

    let initialData = null;
    let templateId = searchParams.template || 'modern';
    let atsScore = null;

    if (params.id !== 'new') {
        const resume = await prisma.resume.findUnique({
            where: { id: params.id },
        });

        if (!resume) {
            redirect('/dashboard');
        }

        if (resume.userId !== user.userId) {
            redirect('/dashboard');
        }

        initialData = JSON.parse(resume.content);
        templateId = resume.templateId;
        atsScore = resume.atsScore;
    }

    return (
        <div className="min-h-screen bg-white">
            <ResumeEditor
                resumeId={params.id === 'new' ? undefined : params.id}
                initialData={initialData}
                templateId={templateId}
                initialAtsScore={atsScore}
            />
        </div>
    );
}
