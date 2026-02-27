'use client';
import React, { useState } from 'react';
import { CVData } from './CVTemplates';
import { Sparkles, Brain, Loader2, CheckCircle2 } from 'lucide-react';

interface AIToolbarProps {
    data: CVData;
    onApplySuggestion: (suggestions: any[]) => void;
    onAtsScoreUpdate: (score: number) => void;
    onTemplateSwitch: (templateId: string) => void;
}

export function AIToolbar({ data, onApplySuggestion, onAtsScoreUpdate, onTemplateSwitch }: AIToolbarProps) {
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [analysis, setAnalysis] = useState<any>(null);
    const [appliedIndices, setAppliedIndices] = useState<Record<number, boolean>>({});

    const handleAnalyze = async () => {
        setIsAnalyzing(true);
        try {
            const response = await fetch('/api/ai/analyze', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ cvData: data }),
            });
            if (response.ok) {
                const result = await response.json();
                setAnalysis(result);
                onAtsScoreUpdate(result.ats_score);
            }
        } catch (error) {
            console.error('Analysis error:', error);
        } finally {
            setIsAnalyzing(false);
        }
    };

    return (
        <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-slate-900 font-bold">
                    <Brain className="text-brand-blue" size={20} />
                    AI Resume Assistant
                </div>
                <button
                    onClick={handleAnalyze}
                    disabled={isAnalyzing}
                    className="flex items-center gap-2 bg-brand-blue text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition disabled:opacity-50"
                >
                    {isAnalyzing ? (
                        <Loader2 className="animate-spin" size={18} />
                    ) : (
                        <Sparkles size={18} />
                    )}
                    Analyze Resume
                </button>
            </div>

            {analysis && (
                <div className="space-y-4">
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-3 bg-white p-3 rounded-lg border flex-1">
                            <div className="text-2xl font-bold text-brand-blue">{analysis.ats_score}</div>
                            <div className="text-xs text-slate-500 leading-tight">
                                Estimated ATS Score.
                            </div>
                        </div>
                        {analysis.template_suggestion && (
                            <div className="bg-blue-50 border border-blue-100 p-3 rounded-lg flex-1 flex items-center justify-between">
                                <div>
                                    <div className="text-[10px] font-bold text-brand-blue uppercase">AI Design Tip</div>
                                    <div className="text-[11px] text-slate-600">Try the <span className="font-bold">{analysis.template_suggestion}</span> layout</div>
                                </div>
                                <button
                                    onClick={() => onTemplateSwitch(analysis.template_suggestion)}
                                    className="bg-brand-blue text-white p-1.5 rounded-md hover:bg-blue-700 transition"
                                    title="Switch Template"
                                >
                                    <Sparkles size={14} />
                                </button>
                            </div>
                        )}
                    </div>

                    <div className="space-y-2">
                        <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Top Suggestions</h4>
                        {analysis.suggestions.slice(0, 3).map((s: any, i: number) => {
                            const isApplied = appliedIndices[i];

                            return (
                                <div key={i} className="bg-white p-3 rounded-lg border text-sm group">
                                    <div className="font-semibold text-slate-800 flex justify-between">
                                        {s.field}
                                        <button
                                            onClick={() => {
                                                onApplySuggestion([s]);
                                                setAppliedIndices(prev => ({ ...prev, [i]: true }));
                                            }}
                                            disabled={isApplied}
                                            className={`${isApplied ? 'text-green-500' : 'text-brand-blue opacity-0 group-hover:opacity-100'} transition flex items-center gap-1 text-xs`}
                                        >
                                            <CheckCircle2 size={14} /> {isApplied ? 'Applied' : 'Apply'}
                                        </button>
                                    </div>
                                    <div className="text-slate-600 text-xs mt-1 italic leading-relaxed">&quot;{s.suggested}&quot;</div>
                                    <div className="text-[10px] text-brand-blue mt-2 font-medium">Why? {s.reason}</div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}

            {!analysis && !isAnalyzing && (
                <p className="text-xs text-slate-500 leading-relaxed">
                    Get real-time AI feedback on your resume content, ATS scoring, and industry-standard improvements.
                </p>
            )}
        </div>
    );
}
