'use client';

import { useState, useEffect, ChangeEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Navbar, Footer, ModernTemplate, ClassicTemplate, initialCVData, CVData } from '@/components';
import { Save, Download, ChevronLeft, Layout, Loader2 } from 'lucide-react';
import dynamic from 'next/dynamic';
import CVAIAssistant from '@/components/CVAIAssistantDebug'; // Using debug version for testing
import { AISuggestion } from '@/lib/gemini';

const CVDownloadButton = dynamic(
    () => import('@/components/CVDownloadButton'),
    { ssr: false, loading: () => <button className="btn btn-disabled flex items-center gap-2"><Loader2 className="w-4 h-4 animate-spin" /> Loading PDF...</button> }
);

export default function CVEditorPage({ params }: { params: { id: string } }) {
    const router = useRouter();
    const [cvData, setCvData] = useState<CVData>(initialCVData);
    const [activeTemplate, setActiveTemplate] = useState<'modern' | 'classic'>('modern');
    const [saving, setSaving] = useState(false);
    const [loading, setLoading] = useState(true);
    const [isOwned, setIsOwned] = useState(false);
    const [productId, setProductId] = useState<string | null>(null);
    const [verifying, setVerifying] = useState(false);

    useEffect(() => {
        // Check for payment verification
        const searchParams = new URLSearchParams(window.location.search);
        const reference = searchParams.get('reference');
        if (reference) {
            verifyPayment(reference);
        } else {
            fetchCV();
        }
    }, [params.id]);

    const fetchCV = async () => {
        try {
            const response = await fetch(`/api/cv/${params.id}`);
            const data = await response.json();
            if (data.success) {
                if (data.cv.content) {
                    setCvData(data.cv.content);
                }
                setIsOwned(data.isOwned);
                setProductId(data.cv.productId);
            } else {
                console.log('CV not found or new session');
            }
        } catch (error) {
            console.error('Failed to load CV', error);
        } finally {
            setLoading(false);
        }
    };

    const verifyPayment = async (reference: string) => {
        setVerifying(true);
        try {
            const response = await fetch(`/api/payments/verify?reference=${reference}`);
            const data = await response.json();
            if (data.success) {
                alert('Payment Successful! You can now download your CV.');
                router.replace(`/cv-builder/${params.id}`);
                await fetchCV(); // Refresh to update isOwned
            } else {
                alert('Payment verification failed. Please contact support.');
                fetchCV();
            }
        } catch (error) {
            console.error('Verification error:', error);
            alert('Error verifying payment');
            fetchCV();
        } finally {
            setVerifying(false);
        }
    };

    const handlePersonalInfoChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setCvData(prev => ({
            ...prev,
            personalInfo: { ...prev.personalInfo, [name]: value }
        }));
    };

    const handleSummaryChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
        setCvData(prev => ({ ...prev, summary: e.target.value }));
    };

    const handleExperienceChange = (index: number, field: string, value: string) => {
        const newExperience = [...cvData.experience];
        newExperience[index] = { ...newExperience[index], [field]: value };
        setCvData(prev => ({ ...prev, experience: newExperience }));
    };

    const applyAISuggestion = (suggestion: AISuggestion) => {
        setCvData(prev => {
            const newData = { ...prev };
            
            if (suggestion.section === 'personalInfo') {
                newData.personalInfo = {
                    ...newData.personalInfo,
                    [suggestion.field]: suggestion.suggested
                };
            } else if (suggestion.section === 'summary') {
                newData.summary = suggestion.suggested;
            } else if (suggestion.section === 'experience') {
                const expIndex = parseInt(suggestion.field.split('.')[0]);
                const field = suggestion.field.split('.')[1];
                if (newData.experience[expIndex]) {
                    newData.experience[expIndex] = {
                        ...newData.experience[expIndex],
                        [field]: suggestion.suggested
                    };
                }
            } else if (suggestion.section === 'skills') {
                newData.skills = suggestion.suggested.split(',').map(s => s.trim());
            }
            
            return newData;
        });
    };

    const generateContent = (section: string, content: string) => {
        if (section === 'summary') {
            setCvData(prev => ({ ...prev, summary: content }));
        }
    };

    const saveCV = async () => {
        setSaving(true);
        try {
            const response = await fetch('/api/cv', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    id: params.id,
                    content: cvData,
                    name: cvData.personalInfo.fullName + "'s CV",
                }),
            });
            const data = await response.json();

            if (data.success) {
                alert('CV Saved Successfully!');
            } else {
                alert('Failed to save: ' + data.error);
            }
        } catch (error) {
            console.error('Failed to save', error);
            alert('Error saving CV');
        } finally {
            setSaving(false);
        }
    };

    const handleBuy = async () => {
        if (!productId) return;
        try {
            await saveCV();
            const response = await fetch('/api/payments/initialize', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    productId,
                    callbackUrl: window.location.href
                }),
            });
            const data = await response.json();
            if (data.success) {
                window.location.href = data.authorizationUrl;
            } else {
                alert('Payment initialization failed: ' + (data.error || 'Unknown error'));
            }
        } catch (error) {
            console.error('Buy error:', error);
            alert('Failed to start payment');
        }
    };

    if (loading || verifying) {
        return (
            <div className="min-h-screen bg-slate-50 flex items-center justify-center flex-col gap-4">
                <Loader2 className="w-12 h-12 animate-spin text-brand-purple" />
                <p className="text-slate-500">{verifying ? 'Verifying Payment...' : 'Loading CV...'}</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-100 flex flex-col">
            <Navbar />

            {/* Editor Toolbar */}
            <div className="bg-white border-b sticky top-16 z-10 shadow-sm">
                <div className="container-custom py-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <button onClick={() => router.back()} className="text-slate-500 hover:text-slate-800">
                            <ChevronLeft className="w-6 h-6" />
                        </button>
                        <h1 className="font-bold text-xl text-slate-800">CV Editor</h1>
                        <div className="flex bg-slate-100 rounded-lg p-1 ml-4">
                            <button
                                onClick={() => setActiveTemplate('modern')}
                                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${activeTemplate === 'modern' ? 'bg-white shadow-sm text-brand-purple' : 'text-slate-600'}`}
                            >
                                Modern
                            </button>
                            <button
                                onClick={() => setActiveTemplate('classic')}
                                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${activeTemplate === 'classic' ? 'bg-white shadow-sm text-brand-purple' : 'text-slate-600'}`}
                            >
                                Classic
                            </button>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={saveCV}
                            disabled={saving}
                            className="btn btn-secondary flex items-center gap-2"
                        >
                            <Save className="w-4 h-4" />
                            {saving ? 'Saving...' : 'Save Draft'}
                        </button>

                        {isOwned ? (
                            <CVDownloadButton
                                data={cvData}
                                template={activeTemplate}
                                fileName={`${cvData.personalInfo.fullName.replace(/\s+/g, '_')}_CV.pdf`}
                            />
                        ) : (
                            <button
                                onClick={handleBuy}
                                className="btn btn-primary flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-emerald-700 hover:from-emerald-600 hover:to-emerald-800"
                            >
                                <Download className="w-4 h-4" />
                                Buy & Download
                            </button>
                        )}
                    </div>
                </div>
            </div>

            <div className="flex-1 container-custom py-8 flex gap-8 h-[calc(100vh-140px)]">
                {/* Editor Form (Left Side) */}
                <div className="w-1/3 bg-white rounded-xl shadow-sm overflow-y-auto p-6 scrollbar-thin">
                    <h2 className="text-lg font-bold mb-6 flex items-center gap-2 text-slate-800">
                        <Layout className="w-5 h-5" />
                        Edit Content
                    </h2>

                    <div className="space-y-6">
                        {/* Personal Info */}
                        <section>
                            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">Personal Details</h3>
                            <div className="space-y-3">
                                <input
                                    type="text"
                                    name="fullName"
                                    value={cvData.personalInfo.fullName}
                                    onChange={handlePersonalInfoChange}
                                    placeholder="Full Name"
                                    className="input"
                                />
                                <input
                                    type="text"
                                    name="jobTitle"
                                    value={cvData.personalInfo.jobTitle}
                                    onChange={handlePersonalInfoChange}
                                    placeholder="Professional Title"
                                    className="input"
                                />
                                <input
                                    type="email"
                                    name="email"
                                    value={cvData.personalInfo.email}
                                    onChange={handlePersonalInfoChange}
                                    placeholder="Email"
                                    className="input"
                                />
                                <input
                                    type="tel"
                                    name="phone"
                                    value={cvData.personalInfo.phone}
                                    onChange={handlePersonalInfoChange}
                                    placeholder="Phone"
                                    className="input"
                                />
                                <input
                                    type="text"
                                    name="address"
                                    value={cvData.personalInfo.address}
                                    onChange={handlePersonalInfoChange}
                                    placeholder="Location"
                                    className="input"
                                />
                            </div>
                        </section>

                        <hr className="border-slate-100" />

                        {/* Summary */}
                        <section>
                            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">Professional Summary</h3>
                            <textarea
                                value={cvData.summary}
                                onChange={handleSummaryChange}
                                rows={4}
                                className="input resize-none"
                                placeholder="Write a brief summary..."
                            />
                        </section>

                        <hr className="border-slate-100" />

                        {/* Experience */}
                        <section>
                            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">Experience</h3>
                            {cvData.experience.map((exp, index) => (
                                <div key={exp.id} className="bg-slate-50 p-4 rounded-lg mb-4 space-y-3">
                                    <input
                                        type="text"
                                        value={exp.jobTitle}
                                        onChange={(e) => handleExperienceChange(index, 'jobTitle', e.target.value)}
                                        placeholder="Job Title"
                                        className="input bg-white"
                                    />
                                    <input
                                        type="text"
                                        value={exp.company}
                                        onChange={(e) => handleExperienceChange(index, 'company', e.target.value)}
                                        placeholder="Company"
                                        className="input bg-white"
                                    />
                                    <div className="grid grid-cols-2 gap-2">
                                        <input
                                            type="text"
                                            value={exp.startDate}
                                            onChange={(e) => handleExperienceChange(index, 'startDate', e.target.value)}
                                            placeholder="Start Date"
                                            className="input bg-white"
                                        />
                                        <input
                                            type="text"
                                            value={exp.endDate}
                                            onChange={(e) => handleExperienceChange(index, 'endDate', e.target.value)}
                                            placeholder="End Date"
                                            className="input bg-white"
                                        />
                                    </div>
                                    <textarea
                                        value={exp.description}
                                        onChange={(e) => handleExperienceChange(index, 'description', e.target.value)}
                                        rows={3}
                                        placeholder="Description"
                                        className="input bg-white resize-none"
                                    />
                                </div>
                            ))}
                            <button className="text-sm text-brand-purple font-medium hover:underline">+ Add Experience</button>
                        </section>
                    </div>
                </div>

                {/* Live Preview (Right Side) */}
                <div className="flex-1 bg-slate-200 rounded-xl overflow-y-auto flex justify-center p-8">
                    <div className="transform scale-90 origin-top">
                        {activeTemplate === 'modern' ? (
                            <ModernTemplate data={cvData} />
                        ) : (
                            <ClassicTemplate data={cvData} />
                        )}
                    </div>
                </div>
            </div>

            {/* AI Assistant */}
            <CVAIAssistant 
                cvData={cvData}
                onApplySuggestion={applyAISuggestion}
                onGenerateContent={generateContent}
            />
        </div>
    );
}
