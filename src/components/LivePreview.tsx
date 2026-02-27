'use client';
import React from 'react';
import { CVData, ModernTemplate, ClassicTemplate, CreativeTemplate, DesignTheme } from './CVTemplates';

interface LivePreviewProps {
    data: CVData;
    templateId: string;
    theme?: DesignTheme;
}

export function LivePreview({ data, templateId, theme }: LivePreviewProps) {
    // Map templateId to component
    switch (templateId) {
        case 'tech-modern':
        case 'modern':
            return <ModernTemplate data={data} theme={theme} />;
        case 'creative-designer':
        case 'creative':
            return <CreativeTemplate data={data} theme={theme} />;
        case 'business-executive':
        case 'classic':
            return <ClassicTemplate data={data} theme={theme} />;
        default:
            return <ModernTemplate data={data} theme={theme} />;
    }
}
