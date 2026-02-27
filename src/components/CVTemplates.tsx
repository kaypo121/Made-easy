'use client';
import React from 'react';

export interface DesignTheme {
    primaryColor: string;
    font: 'sans' | 'serif' | 'mono';
    accentColor?: string;
}

export const defaultTheme: DesignTheme = {
    primaryColor: '#2563eb', // brand-blue
    font: 'sans',
    accentColor: '#3b82f6',
};

export interface CVData {
    personalInfo: {
        fullName: string;
        email: string;
        phone: string;
        address: string;
        jobTitle: string;
    };
    summary: string;
    experience: {
        id: string;
        jobTitle: string;
        company: string;
        startDate: string;
        endDate: string;
        description: string;
    }[];
    education: {
        id: string;
        degree: string;
        school: string;
        graduationDate: string;
    }[];
    skills: string[];
    theme?: DesignTheme;
    templateId?: string;
}

export const initialCVData: CVData = {
    personalInfo: {
        fullName: 'Your Name',
        email: 'your.email@example.com',
        phone: '+1 234 567 8900',
        address: 'City, Country',
        jobTitle: 'Professional Title',
    },
    summary: 'A brief summary of your professional background and key achievements.',
    experience: [
        {
            id: '1',
            jobTitle: 'Job Title',
            company: 'Company Name',
            startDate: '2020-01',
            endDate: 'Present',
            description: 'Key responsibilities and achievements in this role.',
        }
    ],
    education: [
        {
            id: '1',
            degree: 'Bachelor of Science',
            school: 'University Name',
            graduationDate: '2019',
        }
    ],
    skills: ['Skill 1', 'Skill 2', 'Skill 3'],
};

interface TemplateProps {
    data: CVData;
    theme?: DesignTheme;
}

const getFontClass = (font?: string) => {
    switch (font) {
        case 'serif': return 'font-serif';
        case 'mono': return 'font-mono';
        default: return 'font-sans';
    }
};

export function ModernTemplate({ data, theme = defaultTheme }: TemplateProps) {
    const fontClass = getFontClass(theme.font);

    return (
        <div className={`bg-white text-slate-800 p-8 shadow-md min-h-[1000px] w-[800px] mx-auto ${fontClass}`}>
            <header className="pb-6 mb-6" style={{ borderBottom: `4px solid ${theme.primaryColor}` }}>
                <h1 className="text-4xl font-bold text-slate-900 uppercase tracking-wide">{data.personalInfo.fullName}</h1>
                <p className="text-xl font-medium mt-2" style={{ color: theme.primaryColor }}>{data.personalInfo.jobTitle}</p>
                <div className="flex flex-wrap gap-4 mt-4 text-sm text-slate-600">
                    <span>{data.personalInfo.email}</span>
                    <span>|</span>
                    <span>{data.personalInfo.phone}</span>
                    <span>|</span>
                    <span>{data.personalInfo.address}</span>
                </div>
            </header>

            <section className="mb-6">
                <h2 className="text-lg font-bold text-slate-900 border-b border-slate-200 pb-2 mb-3 uppercase">Professional Summary</h2>
                <p className="text-slate-700 leading-relaxed">{data.summary}</p>
            </section>

            <section className="mb-6">
                <h2 className="text-lg font-bold text-slate-900 border-b border-slate-200 pb-2 mb-3 uppercase">Experience</h2>
                <div className="space-y-4">
                    {data.experience.map((exp) => (
                        <div key={exp.id}>
                            <div className="flex justify-between items-baseline">
                                <h3 className="font-bold text-slate-800">{exp.jobTitle}</h3>
                                <span className="text-sm text-slate-500">{exp.startDate} - {exp.endDate}</span>
                            </div>
                            <p className="font-medium text-sm" style={{ color: theme.primaryColor }}>{exp.company}</p>
                            <p className="text-slate-700 mt-1">{exp.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            <div className="grid grid-cols-2 gap-8">
                <section>
                    <h2 className="text-lg font-bold text-slate-900 border-b border-slate-200 pb-2 mb-3 uppercase">Education</h2>
                    <div className="space-y-3">
                        {data.education.map((edu) => (
                            <div key={edu.id}>
                                <h3 className="font-bold text-slate-800">{edu.degree}</h3>
                                <p className="text-slate-600">{edu.school}, {edu.graduationDate}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section>
                    <h2 className="text-lg font-bold text-slate-900 border-b border-slate-200 pb-2 mb-3 uppercase">Skills</h2>
                    <ul className="list-disc list-inside text-slate-700 grid grid-cols-1 gap-1">
                        {data.skills.map((skill, index) => (
                            <li key={index}>{skill}</li>
                        ))}
                    </ul>
                </section>
            </div>
        </div>
    );
}

export function ClassicTemplate({ data, theme = defaultTheme }: TemplateProps) {
    const fontClass = getFontClass(theme.font || 'serif'); // Default classic to serif if not specified

    return (
        <div className={`bg-white text-gray-900 p-8 shadow-md min-h-[1000px] w-[800px] mx-auto ${fontClass}`}>
            <header className="text-center border-b border-gray-300 pb-6 mb-8">
                <h1 className="text-3xl font-bold" style={{ color: theme.primaryColor === '#2563eb' ? '#111827' : theme.primaryColor }}>{data.personalInfo.fullName}</h1>
                <p className="text-lg italic mt-1">{data.personalInfo.jobTitle}</p>
                <p className="text-sm mt-2 text-gray-600">
                    {data.personalInfo.address} • {data.personalInfo.phone} • {data.personalInfo.email}
                </p>
            </header>

            <section className="mb-6">
                <h2 className="text-lg font-bold border-b pb-1 mb-3" style={{ borderBottomColor: theme.primaryColor }}>Summary</h2>
                <p className="text-gray-800">{data.summary}</p>
            </section>

            <section className="mb-6">
                <h2 className="text-lg font-bold border-b pb-1 mb-3" style={{ borderBottomColor: theme.primaryColor }}>Experience</h2>
                <div className="space-y-4">
                    {data.experience.map((exp) => (
                        <div key={exp.id}>
                            <div className="flex justify-between font-bold">
                                <h3>{exp.company}</h3>
                                <span>{exp.startDate} – {exp.endDate}</span>
                            </div>
                            <div className="italic mb-1">{exp.jobTitle}</div>
                            <p className="text-gray-800">{exp.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="mb-6">
                <h2 className="text-lg font-bold border-b pb-1 mb-3" style={{ borderBottomColor: theme.primaryColor }}>Education</h2>
                <div className="space-y-2">
                    {data.education.map((edu) => (
                        <div key={edu.id}>
                            <div className="flex justify-between">
                                <span className="font-bold">{edu.school}</span>
                                <span>{edu.graduationDate}</span>
                            </div>
                            <div>{edu.degree}</div>
                        </div>
                    ))}
                </div>
            </section>
            <section>
                <h2 className="text-lg font-bold border-b pb-1 mb-3" style={{ borderBottomColor: theme.primaryColor }}>Skills</h2>
                <p className="text-gray-800">{data.skills.join(' • ')}</p>
            </section>
        </div>
    );
}

export function CreativeTemplate({ data, theme = defaultTheme }: TemplateProps) {
    const fontClass = getFontClass(theme.font);

    return (
        <div className={`bg-white text-slate-900 shadow-2xl min-h-[1056px] w-[816px] mx-auto overflow-hidden flex ${fontClass}`}>
            {/* Sidebar */}
            <aside className="w-[280px] p-8 shrink-0 text-white" style={{ backgroundColor: theme.primaryColor }}>
                <div className="mb-10 text-center">
                    <div className="w-32 h-32 bg-white/10 rounded-full mx-auto mb-6 border-4 flex items-center justify-center text-4xl font-bold text-white uppercase shadow-lg" style={{ borderColor: theme.accentColor || 'rgba(255,255,255,0.3)' }}>
                        {data.personalInfo.fullName.charAt(0)}
                    </div>
                    <h1 className="text-2xl font-bold tracking-tight">{data.personalInfo.fullName}</h1>
                    <p className="font-semibold mt-2 text-sm uppercase tracking-wider" style={{ color: theme.accentColor || '#3b82f6' }}>{data.personalInfo.jobTitle}</p>
                </div>

                <div className="space-y-8">
                    <section>
                        <h2 className="text-[10px] font-black uppercase tracking-[0.2em] mb-4 border-b pb-2" style={{ color: 'rgba(255,255,255,0.5)', borderColor: 'rgba(255,255,255,0.2)' }}>Contact</h2>
                        <ul className="space-y-3 text-xs" style={{ color: 'rgba(255,255,255,0.8)' }}>
                            <li className="flex flex-col gap-1">
                                <span className="font-bold uppercase text-[9px]" style={{ color: 'rgba(255,255,255,0.4)' }}>Email</span>
                                <span className="break-all">{data.personalInfo.email}</span>
                            </li>
                            <li className="flex flex-col gap-1">
                                <span className="font-bold uppercase text-[9px]" style={{ color: 'rgba(255,255,255,0.4)' }}>Phone</span>
                                <span>{data.personalInfo.phone}</span>
                            </li>
                            <li className="flex flex-col gap-1">
                                <span className="font-bold uppercase text-[9px]" style={{ color: 'rgba(255,255,255,0.4)' }}>Location</span>
                                <span>{data.personalInfo.address}</span>
                            </li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-[10px] font-black uppercase tracking-[0.2em] mb-4 border-b pb-2" style={{ color: 'rgba(255,255,255,0.5)', borderColor: 'rgba(255,255,255,0.2)' }}>Expertise</h2>
                        <div className="flex flex-wrap gap-2">
                            {data.skills.map((skill, i) => (
                                <span key={i} className="px-2.5 py-1.5 bg-white/10 rounded-lg text-[10px] font-bold text-slate-200 border border-white/10">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </section>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-12 bg-white flex flex-col gap-10">
                <section>
                    <h2 className="text-xs font-black uppercase tracking-[0.3em] text-slate-900 mb-4 flex items-center gap-3">
                        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: theme.primaryColor }}></span>
                        About Me
                    </h2>
                    <p className="text-slate-600 leading-relaxed text-sm antialiased">{data.summary}</p>
                </section>

                <section>
                    <h2 className="text-xs font-black uppercase tracking-[0.3em] text-slate-900 mb-6 flex items-center gap-3">
                        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: theme.primaryColor }}></span>
                        Experience
                    </h2>
                    <div className="space-y-8">
                        {data.experience.map((exp) => (
                            <div key={exp.id} className="group relative">
                                <div className="flex justify-between items-baseline mb-1">
                                    <h3 className="font-bold text-slate-900 text-base transition-colors hover:text-brand-blue">{exp.jobTitle}</h3>
                                    <span className="text-[9px] font-bold text-slate-400 bg-slate-50 px-2 py-1 rounded-full uppercase tracking-tighter">{exp.startDate} — {exp.endDate}</span>
                                </div>
                                <p className="text-[11px] font-black mb-3 tracking-widest uppercase" style={{ color: theme.primaryColor }}>{exp.company}</p>
                                <p className="text-slate-600 text-sm leading-relaxed antialiased">{exp.description}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section>
                    <h2 className="text-xs font-black uppercase tracking-[0.3em] text-slate-900 mb-6 flex items-center gap-3">
                        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: theme.primaryColor }}></span>
                        Education
                    </h2>
                    <div className="grid grid-cols-1 gap-4">
                        {data.education.map((edu) => (
                            <div key={edu.id} className="flex justify-between items-start">
                                <div>
                                    <h3 className="font-bold text-slate-900 text-sm">{edu.degree}</h3>
                                    <p className="text-slate-500 text-xs font-medium">{edu.school}</p>
                                </div>
                                <span className="text-[10px] font-bold text-slate-400 uppercase">{edu.graduationDate}</span>
                            </div>
                        ))}
                    </div>
                </section>
            </main>
        </div>
    );
}
