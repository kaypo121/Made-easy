'use client';
import React, { useState } from 'react';
import { Palette, Sparkles, Layout, Monitor, CheckCircle2 } from 'lucide-react';
import { DesignTheme } from './CVTemplates';

interface DesignStudioProps {
    currentTemplateId: string;
    onTemplateSwitch: (templateId: string) => void;
    currentTheme: DesignTheme;
    onThemeChange: (theme: DesignTheme) => void;
    onAiMagicDesign: (prompt: string) => void;
    isAiBusy: boolean;
}

const colorThemes = [
    { name: 'Corporate Blue', primary: '#2563eb', accent: '#3b82f6', bg: 'bg-blue-600' },
    { name: 'Emerald Growth', primary: '#059669', accent: '#10b981', bg: 'bg-emerald-600' },
    { name: 'Midnight', primary: '#1e293b', accent: '#334155', bg: 'bg-slate-900' },
    { name: 'Royal Purple', primary: '#7c3aed', accent: '#8b5cf6', bg: 'bg-violet-600' },
    { name: 'Crimson Executive', primary: '#be123c', accent: '#e11d48', bg: 'bg-rose-700' },
    { name: 'Modern Amber', primary: '#d97706', accent: '#f59e0b', bg: 'bg-amber-600' },
];

const fonts = [
    { id: 'sans', name: 'Modern Sans', description: 'Clean and highly readable' },
    { id: 'serif', name: 'Elegant Serif', description: 'Traditional and professional' },
    { id: 'mono', name: 'Tech Mono', description: 'Precise and technical' },
];

const templates = [
    {
        id: 'modern',
        name: 'Modern Professional',
        description: 'Clean, balanced, and ATS-friendly. Best for tech and corporate roles.',
        thumbnail: 'bg-slate-50 border-t-4 border-brand-blue'
    },
    {
        id: 'classic',
        name: 'Executive Classic',
        description: 'Traditional, elegant, and authority-focused. Best for law and finance.',
        thumbnail: 'bg-white border-b-2 border-slate-200'
    },
    {
        id: 'creative',
        name: 'Creative Portfolio',
        description: 'Bold, multi-column, and vibrant. Best for design and marketing.',
        thumbnail: 'bg-slate-900 border-l-8 border-brand-blue'
    }
];

export function DesignStudio({
    currentTemplateId,
    onTemplateSwitch,
    currentTheme,
    onThemeChange,
    onAiMagicDesign,
    isAiBusy
}: DesignStudioProps) {
    const [magicPrompt, setMagicPrompt] = useState('');

    const handleMagicSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (magicPrompt.trim() && !isAiBusy) {
            onAiMagicDesign(magicPrompt);
            setMagicPrompt('');
        }
    };

    return (
        <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
            {/* AI Magic Design Section */}
            <section>
                <div className="flex items-center gap-2 text-slate-800 font-bold mb-4">
                    <Sparkles className="text-amber-500" size={18} />
                    Magic Design Assistant
                </div>
                <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 shadow-xl border border-slate-700/50 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue/10 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-brand-blue/20 transition-colors" />

                    <p className="text-slate-300 text-sm mb-4 leading-relaxed">
                        Tell the AI how you want your resume to look. Type &quot;Make it more creative&quot; or &quot;Optimized for a law professional&quot;.
                    </p>

                    <form onSubmit={handleMagicSubmit} className="relative">
                        <input
                            type="text"
                            value={magicPrompt}
                            onChange={(e) => setMagicPrompt(e.target.value)}
                            placeholder="e.g., Make it look like a high-end designer resume..."
                            className="w-full bg-slate-800/50 border border-slate-600 rounded-xl py-3 px-4 text-white text-sm placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-blue/50 focus:border-brand-blue transition pr-12"
                        />
                        <button
                            type="submit"
                            disabled={!magicPrompt.trim() || isAiBusy}
                            className="absolute right-2 top-1.5 p-2 bg-brand-blue text-white rounded-lg hover:bg-blue-600 transition disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
                        >
                            {isAiBusy ? (
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            ) : (
                                <Sparkles size={18} />
                            )}
                        </button>
                    </form>
                </div>
            </section>

            {/* Template Selection Section */}
            <section>
                <div className="flex items-center gap-2 text-slate-800 font-bold mb-4">
                    <Layout className="text-brand-blue" size={18} />
                    Visual Templates
                </div>
                <div className="grid grid-cols-1 gap-4">
                    {templates.map((t) => (
                        <button
                            key={t.id}
                            onClick={() => onTemplateSwitch(t.id)}
                            className={`group text-left p-4 rounded-2xl border-2 transition-all flex items-start gap-4 hover:shadow-md ${currentTemplateId === t.id
                                ? 'border-brand-blue bg-blue-50/50 shadow-sm'
                                : 'border-slate-100 bg-white hover:border-slate-200'
                                }`}
                        >
                            <div className={`w-16 h-20 rounded-lg shrink-0 shadow-sm transition-transform group-hover:scale-105 ${t.thumbnail} flex flex-col p-1.5 gap-1`}>
                                <div className="w-full h-1 bg-slate-200 rounded-full opacity-50" />
                                <div className="w-3/4 h-1 bg-slate-200 rounded-full opacity-50" />
                                <div className="mt-auto w-full h-1.5 bg-brand-blue/20 rounded-full" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between mb-1">
                                    <h3 className={`font-bold text-sm ${currentTemplateId === t.id ? 'text-brand-blue' : 'text-slate-900'}`}>
                                        {t.name}
                                    </h3>
                                    {currentTemplateId === t.id && (
                                        <CheckCircle2 className="text-brand-blue" size={16} />
                                    )}
                                </div>
                                <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">
                                    {t.description}
                                </p>
                            </div>
                        </button>
                    ))}
                </div>
            </section>

            {/* Preset Color Themes */}
            <section>
                <div className="flex items-center gap-2 text-slate-800 font-bold mb-4">
                    <Palette className="text-brand-blue" size={18} />
                    Color Themes
                </div>
                <div className="grid grid-cols-3 gap-3">
                    {colorThemes.map((theme) => (
                        <button
                            key={theme.name}
                            onClick={() => onThemeChange({ ...currentTheme, primaryColor: theme.primary, accentColor: theme.accent })}
                            className={`group relative p-3 rounded-xl border-2 transition-all hover:scale-105 ${currentTheme.primaryColor === theme.primary
                                ? 'border-brand-blue bg-blue-50/50'
                                : 'border-slate-100 bg-white hover:border-slate-200'
                                }`}
                            title={theme.name}
                        >
                            <div className={`w-full h-8 rounded-md mb-1.5 ${theme.bg} shadow-sm`} />
                            <div className="text-[10px] font-bold text-slate-700 text-center truncate">{theme.name.split(' ')[0]}</div>
                            {currentTheme.primaryColor === theme.primary && (
                                <div className="absolute -top-1 -right-1 bg-brand-blue text-white rounded-full p-0.5 shadow-sm">
                                    <CheckCircle2 size={10} />
                                </div>
                            )}
                        </button>
                    ))}
                </div>
            </section>

            {/* Typography Selection */}
            <section>
                <div className="flex items-center gap-2 text-slate-800 font-bold mb-4">
                    <Monitor className="text-brand-blue" size={18} />
                    Typography
                </div>
                <div className="flex flex-col gap-2">
                    {fonts.map((f) => (
                        <button
                            key={f.id}
                            onClick={() => onThemeChange({ ...currentTheme, font: f.id as any })}
                            className={`flex items-center justify-between p-3 rounded-xl border-2 transition-all ${currentTheme.font === f.id
                                ? 'border-brand-blue bg-blue-50/50'
                                : 'border-slate-100 bg-white hover:border-slate-200'
                                }`}
                        >
                            <div className="text-left">
                                <div className={`text-sm font-bold ${f.id === 'serif' ? 'font-serif' : f.id === 'mono' ? 'font-mono' : 'font-sans'}`}>
                                    {f.name}
                                </div>
                                <div className="text-[10px] text-slate-500">{f.description}</div>
                            </div>
                            {currentTheme.font === f.id && (
                                <CheckCircle2 className="text-brand-blue" size={16} />
                            )}
                        </button>
                    ))}
                </div>
            </section>
        </div>
    );
}
