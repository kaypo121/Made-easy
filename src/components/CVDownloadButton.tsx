'use client';

import React from 'react';
import { PDFDownloadLink } from '@react-pdf/renderer';
import { CVPdfDocument } from './CVPdfDocument';
import { CVData } from './CVTemplates';
import { Loader2, Download } from 'lucide-react';

interface CVDownloadButtonProps {
    data: CVData;
    template: 'modern' | 'classic';
    fileName: string;
}

export default function CVDownloadButton({ data, template, fileName }: CVDownloadButtonProps) {
    return (
        <PDFDownloadLink
            document={<CVPdfDocument data={data} template={template} />}
            fileName={fileName}
            className="btn btn-primary flex items-center gap-2"
        >
            {/* @ts-ignore */}
            {({ loading }) => (
                <>
                    {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
                    {loading ? 'Generating...' : 'Download PDF'}
                </>
            )}
        </PDFDownloadLink>
    );
}
