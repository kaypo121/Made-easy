'use client';
import React from 'react';
import { CVData } from './CVTemplates';
import { Plus, Trash2 } from 'lucide-react';

interface SectionFormsProps {
    activeSection: 'personalInfo' | 'summary' | 'experience' | 'education' | 'skills';
    data: CVData;
    onChange: (section: string, value: any) => void;
}

export function SectionForms({ activeSection, data, onChange }: SectionFormsProps) {
    const handlePersonalInfoChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        onChange('personalInfo', {
            ...data.personalInfo,
            [e.target.name]: e.target.value,
        });
    };

    if (activeSection === 'personalInfo') {
        return (
            <div className="space-y-4">
                <h2 className="text-xl font-bold text-slate-900 mb-6">Personal Information</h2>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                    <input
                        type="text"
                        name="fullName"
                        value={data.personalInfo.fullName}
                        onChange={handlePersonalInfoChange}
                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-brand-blue outline-none"
                        placeholder="John Doe"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Job Title</label>
                    <input
                        type="text"
                        name="jobTitle"
                        value={data.personalInfo.jobTitle}
                        onChange={handlePersonalInfoChange}
                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-brand-blue outline-none"
                        placeholder="Software Engineer"
                    />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                        <input
                            type="email"
                            name="email"
                            value={data.personalInfo.email}
                            onChange={handlePersonalInfoChange}
                            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-brand-blue outline-none"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
                        <input
                            type="text"
                            name="phone"
                            value={data.personalInfo.phone}
                            onChange={handlePersonalInfoChange}
                            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-brand-blue outline-none"
                        />
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Address</label>
                    <input
                        type="text"
                        name="address"
                        value={data.personalInfo.address}
                        onChange={handlePersonalInfoChange}
                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-brand-blue outline-none"
                        placeholder="City, Country"
                    />
                </div>
            </div>
        );
    }

    if (activeSection === 'summary') {
        return (
            <div className="space-y-4">
                <h2 className="text-xl font-bold text-slate-900 mb-6">Professional Summary</h2>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Summary</label>
                    <textarea
                        value={data.summary}
                        onChange={(e) => onChange('summary', e.target.value)}
                        className="w-full h-48 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-brand-blue outline-none resize-none"
                        placeholder="Describe your professional background..."
                    />
                </div>
            </div>
        );
    }

    if (activeSection === 'experience') {
        const addExperience = () => {
            const newExp = {
                id: Math.random().toString(36).substr(2, 9),
                jobTitle: '',
                company: '',
                startDate: '',
                endDate: '',
                description: '',
            };
            onChange('experience', [...data.experience, newExp]);
        };

        const updateExperience = (id: string, field: string, value: string) => {
            const updated = data.experience.map((exp) =>
                exp.id === id ? { ...exp, [field]: value } : exp
            );
            onChange('experience', updated);
        };

        const removeExperience = (id: string) => {
            onChange('experience', data.experience.filter((exp) => exp.id !== id));
        };

        return (
            <div className="space-y-6">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-slate-900">Work Experience</h2>
                    <button
                        onClick={addExperience}
                        className="flex items-center gap-1 text-sm bg-brand-blue text-white px-3 py-1 rounded-md hover:bg-blue-700 transition"
                    >
                        <Plus size={16} /> Add
                    </button>
                </div>
                {data.experience.map((exp, index) => (
                    <div key={exp.id} className="p-4 border rounded-xl space-y-4 relative group">
                        <button
                            onClick={() => removeExperience(exp.id)}
                            className="absolute top-2 right-2 text-slate-300 hover:text-red-500 transition opacity-0 group-hover:opacity-100"
                        >
                            <Trash2 size={18} />
                        </button>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Company</label>
                                <input
                                    type="text"
                                    value={exp.company}
                                    onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
                                    className="w-full px-3 py-1.5 border rounded-lg text-sm outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Role</label>
                                <input
                                    type="text"
                                    value={exp.jobTitle}
                                    onChange={(e) => updateExperience(exp.id, 'jobTitle', e.target.value)}
                                    className="w-full px-3 py-1.5 border rounded-lg text-sm outline-none"
                                />
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">From</label>
                                <input
                                    type="text"
                                    value={exp.startDate}
                                    onChange={(e) => updateExperience(exp.id, 'startDate', e.target.value)}
                                    className="w-full px-3 py-1.5 border rounded-lg text-sm outline-none"
                                    placeholder="MM/YYYY"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">To</label>
                                <input
                                    type="text"
                                    value={exp.endDate}
                                    onChange={(e) => updateExperience(exp.id, 'endDate', e.target.value)}
                                    className="w-full px-3 py-1.5 border rounded-lg text-sm outline-none"
                                    placeholder="Present"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Description</label>
                            <textarea
                                value={exp.description}
                                onChange={(e) => updateExperience(exp.id, 'description', e.target.value)}
                                className="w-full h-24 px-3 py-1.5 border rounded-lg text-sm outline-none resize-none"
                                placeholder="List your key achievements..."
                            />
                        </div>
                    </div>
                ))}
            </div>
        );
    }

    if (activeSection === 'education') {
        const addEducation = () => {
            const newEdu = {
                id: Math.random().toString(36).substr(2, 9),
                degree: '',
                school: '',
                graduationDate: '',
            };
            onChange('education', [...data.education, newEdu]);
        };

        const updateEducation = (id: string, field: string, value: string) => {
            const updated = data.education.map((edu) =>
                edu.id === id ? { ...edu, [field]: value } : edu
            );
            onChange('education', updated);
        };

        const removeEducation = (id: string) => {
            onChange('education', data.education.filter((edu) => edu.id !== id));
        };

        return (
            <div className="space-y-6">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-slate-900">Education</h2>
                    <button
                        onClick={addEducation}
                        className="flex items-center gap-1 text-sm bg-brand-blue text-white px-3 py-1 rounded-md hover:bg-blue-700 transition"
                    >
                        <Plus size={16} /> Add
                    </button>
                </div>
                {data.education.map((edu) => (
                    <div key={edu.id} className="p-4 border rounded-xl space-y-4 relative group">
                        <button
                            onClick={() => removeEducation(edu.id)}
                            className="absolute top-2 right-2 text-slate-300 hover:text-red-500 transition opacity-0 group-hover:opacity-100"
                        >
                            <Trash2 size={18} />
                        </button>
                        <div>
                            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Institution</label>
                            <input
                                type="text"
                                value={edu.school}
                                onChange={(e) => updateEducation(edu.id, 'school', e.target.value)}
                                className="w-full px-3 py-1.5 border rounded-lg text-sm outline-none"
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Degree</label>
                                <input
                                    type="text"
                                    value={edu.degree}
                                    onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)}
                                    className="w-full px-3 py-1.5 border rounded-lg text-sm outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Year</label>
                                <input
                                    type="text"
                                    value={edu.graduationDate}
                                    onChange={(e) => updateEducation(edu.id, 'graduationDate', e.target.value)}
                                    className="w-full px-3 py-1.5 border rounded-lg text-sm outline-none"
                                />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        );
    }

    if (activeSection === 'skills') {
        return (
            <div className="space-y-4">
                <h2 className="text-xl font-bold text-slate-900 mb-6">Skills</h2>
                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Technical & Soft Skills (comma separated)</label>
                    <textarea
                        value={data.skills.join(', ')}
                        onChange={(e) => {
                            const value = e.target.value;
                            // Update skills only if the last char is not a comma (to allow typing)
                            // or always split but handle empty values better
                            const skillsArray = value.split(',').map(s => s.trim());
                            onChange('skills', skillsArray);
                        }}
                        className="w-full h-48 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-brand-blue outline-none resize-none"
                        placeholder="React, JavaScript, Project Management..."
                    />
                </div>
            </div>
        );
    }

    return null;
}
