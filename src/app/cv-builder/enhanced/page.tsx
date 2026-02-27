'use client';

import { useRouter } from 'next/navigation';
import { Navbar, Footer } from '@/components';
import TemplateShowcase from '@/components/TemplateShowcase';
import { Sparkles } from 'lucide-react';

export default function EnhancedCVTemplatesPage() {
    const router = useRouter();

    const handleTemplateSelect = (templateId: string) => {
        // Navigate to the CV builder with the selected template
        router.push(`/cv-builder/create?template=${templateId}`);
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            <Navbar />

            <TemplateShowcase onSelectTemplate={handleTemplateSelect} />

            <Footer />
        </div>
    );
}