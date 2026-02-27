'use client';
import React, { useState, useEffect, useCallback } from 'react';
import { SectionForms } from './SectionForms';
import { LivePreview } from './LivePreview';
import { AIToolbar } from './AIToolbar';
import { CVData, initialCVData, DesignTheme, defaultTheme } from './CVTemplates';
import { Save, Download, FileText, Sparkles, Palette, Layout, Monitor, Brain } from 'lucide-react';
import { DesignStudio } from './DesignStudio';
import { PDFDownloadLink } from '@react-pdf/renderer';
import { CVPdfDocument } from './CVPdfDocument';
import { useRouter } from 'next/navigation';

interface ResumeEditorProps {
    resumeId?: string;
    initialData?: CVData;
    templateId: string;
    initialAtsScore?: number | null;
}

export function ResumeEditor({ resumeId, initialData, templateId: initialTemplateId, initialAtsScore }: ResumeEditorProps) {
    const [data, setData] = useState<CVData>(initialData || initialCVData);
    const [templateId, setTemplateId] = useState(data.templateId || initialTemplateId);
    const [theme, setTheme] = useState<DesignTheme>(data.theme || defaultTheme);
    const [activeSection, setActiveSection] = useState<'personalInfo' | 'summary' | 'experience' | 'education' | 'skills' | 'design'>('personalInfo');
    const [isDesignAnalyzing, setIsDesignAnalyzing] = useState(false);
    const [isSaving, setIsSaving] = useState(false);
    const [lastSaved, setLastSaved] = useState<Date | null>(null);
    const [saveError, setSaveError] = useState<string | null>(null);
    const [atsScore, setAtsScore] = useState<number | null>(initialAtsScore || null);
    const router = useRouter();

    const handleUpdate = (section: string, value: any) => {
        setData((prev) => ({
            ...prev,
            [section]: value,
        }));
    };

    const handleSave = useCallback(async (isAuto = false) => {
        if (!isAuto) setIsSaving(true);
        setSaveError(null);
        try {
            const response = await fetch(`/api/resumes${resumeId ? `/${resumeId}` : ''}`, {
                method: resumeId ? 'PUT' : 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: (data.personalInfo.fullName || 'Untitled') + ' - Resume',
                    templateId,
                    content: { ...data, templateId, theme },
                    atsScore,
                }),
            });

            if (response.ok) {
                const result = await response.json();
                setLastSaved(new Date());
                if (!resumeId && result.id) {
                    router.push(`/builder/${result.id}`);
                }
            } else {
                setSaveError('Failed to save');
            }
        } catch (error) {
            console.error('Save error:', error);
            setSaveError('Connection error');
        } finally {
            if (!isAuto) setIsSaving(false);
        }
    }, [resumeId, data, templateId, atsScore, theme, router]);

    const handleAiMagicDesign = async (prompt: string) => {
        setIsDesignAnalyzing(true);
        try {
            const response = await fetch('/api/ai/analyze', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ cvData: data, userRequest: `DESIGN REQUEST: ${prompt}` }),
            });
            if (response.ok) {
                const result = await response.json();
                if (result.template_suggestion) {
                    setTemplateId(result.template_suggestion);
                }
                if (result.design_suggestion) {
                    setTheme((prev) => ({
                        ...prev,
                        ...result.design_suggestion
                    }));
                }
            }
        } catch (error) {
            console.error('Magic Design error:', error);
        } finally {
            setIsDesignAnalyzing(false);
        }
    };

    // Auto-save logic
    useEffect(() => {
        if (!resumeId) return; // Don't auto-save if it's a new resume (wait for explicit first save)

        const timer = setTimeout(() => {
            handleSave(true);
        }, 2000);

        return () => clearTimeout(timer);
    }, [handleSave, resumeId]);

    return (
        <div className="flex flex-col h-screen bg-slate-50">
            {/* Header */}
            <header className="bg-white border-b px-6 py-3 flex justify-between items-center z-10">
                <div className="flex items-center gap-4">
                    <FileText className="text-brand-blue" />
                    <h1 className="font-semibold text-slate-800">
                        {data.personalInfo.fullName || 'Untitled Resume'}
                    </h1>
                    {atsScore !== null && (
                        <div className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                            <Sparkles size={12} /> ATS: {atsScore}%
                        </div>
                    )}
                </div>
                <div className="flex items-center gap-6">
                    <div className="hidden md:flex flex-col items-end text-[10px] text-slate-400 font-medium">
                        {isSaving ? (
                            <span className="text-brand-blue animate-pulse">Syncing...</span>
                        ) : saveError ? (
                            <span className="text-red-500">{saveError}</span>
                        ) : lastSaved ? (
                            <span>Last saved at {lastSaved.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                        ) : (
                            <span>All changes synced</span>
                        )}
                    </div>
                    <button
                        onClick={() => handleSave()}
                        disabled={isSaving}
                        className={`flex items-center gap-2 px-4 py-2 border rounded-lg transition text-sm font-bold shadow-sm ${!resumeId
                            ? 'bg-amber-500 text-white border-amber-600 hover:bg-amber-600 ring-4 ring-amber-100'
                            : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                            }`}
                    >
                        <Save size={18} /> {isSaving ? 'Saving...' : !resumeId ? 'Save to Start Analysis' : 'Save'}
                    </button>

                    <PDFDownloadLink
                        key={`${templateId}-${JSON.stringify(theme)}-${data.personalInfo.fullName}`}
                        document={<CVPdfDocument data={data} template={
                            (templateId === 'creative' || templateId === 'creative-designer') ? 'creative' :
                                (templateId === 'classic' || templateId === 'business-executive') ? 'classic' : 'modern'
                        } theme={theme} />}
                        fileName={`${data.personalInfo.fullName.replace(/\s+/g, '_')}_Resume.pdf`}
                        className="flex items-center gap-2 px-4 py-2 bg-brand-blue text-white rounded-lg hover:bg-blue-700 transition text-sm font-bold shadow-sm"
                    >
                        {({ loading }) => (
                            <>
                                <Download size={18} />
                                {loading ? 'Preparing...' : 'Export PDF'}
                            </>
                        )}
                    </PDFDownloadLink>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex flex-1 overflow-hidden">
                {/* Left Sidebar - Forms */}
                <aside className="w-1/3 min-w-[400px] border-r bg-white overflow-y-auto p-6 scrollbar-thin">
                    <div className="flex gap-2 mb-8 overflow-x-auto pb-2 sticky top-0 bg-white z-20 no-scrollbar">
                        {(['personalInfo', 'summary', 'experience', 'education', 'skills', 'design'] as const).map((section) => (
                            <button
                                key={section}
                                onClick={() => setActiveSection(section)}
                                className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 whitespace-nowrap ${activeSection === section
                                    ? 'bg-slate-900 text-white shadow-lg scale-105'
                                    : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                                    }`}
                            >
                                {section === 'personalInfo' && <FileText size={14} />}
                                {section === 'summary' && <Sparkles size={14} />}
                                {section === 'experience' && <Layout size={14} />}
                                {section === 'education' && <Monitor size={14} />}
                                {section === 'skills' && <Brain size={14} />}
                                {section === 'design' && <Palette size={14} />}
                                {section === 'personalInfo' ? 'Info' : section.charAt(0).toUpperCase() + section.slice(1).replace(/([A-Z])/g, ' $1')}
                            </button>
                        ))}
                    </div>

                    {activeSection === 'design' ? (
                        <DesignStudio
                            currentTemplateId={templateId}
                            onTemplateSwitch={setTemplateId}
                            currentTheme={theme}
                            onThemeChange={setTheme}
                            onAiMagicDesign={handleAiMagicDesign}
                            isAiBusy={isDesignAnalyzing}
                        />
                    ) : (
                        <SectionForms
                            activeSection={activeSection as any}
                            data={data}
                            onChange={handleUpdate}
                        />
                    )}

                    <div className="mt-8 pt-8 border-t">
                        <AIToolbar
                            data={data}
                            onApplySuggestion={(suggestions: any[]) => {
                                let newData = { ...data };
                                suggestions.forEach((s: any) => {
                                    if (s.section === 'summary') {
                                        newData.summary = s.suggested;
                                    } else if (s.section === 'personalInfo' || s.field === 'jobTitle' || s.field === 'fullName') {
                                        newData.personalInfo = {
                                            ...newData.personalInfo,
                                            [s.field]: s.suggested
                                        };
                                    } else if (s.section === 'experience' && s.id) {
                                        newData.experience = newData.experience.map(exp =>
                                            exp.id === s.id ? { ...exp, [s.field]: s.suggested } : exp
                                        );
                                    } else if (s.section === 'skills') {
                                        // If suggestion is a list, replace or append? Usually replace is safer for AI "rewrite"
                                        newData.skills = Array.isArray(s.suggested)
                                            ? s.suggested
                                            : s.suggested.split(',').map((item: string) => item.trim());
                                    }
                                });
                                setData(newData);
                            }}
                            onAtsScoreUpdate={setAtsScore}
                            onTemplateSwitch={setTemplateId}
                        />
                    </div>
                </aside>

                {/* Right Panel - Live Preview */}
                <section className="flex-1 bg-slate-200 overflow-y-auto p-12 scrollbar-thin flex justify-center">
                    <div className="transform scale-90 origin-top">
                        <LivePreview data={data} templateId={templateId} theme={theme} />
                    </div>
                </section>
            </main>
        </div>
    );
}
