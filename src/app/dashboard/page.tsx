'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { FileText, Plus, LogOut, User, Settings, Edit3, Trash2, Download } from 'lucide-react';
import { Navbar, Footer } from '@/components';

interface Resume {
    id: string;
    name: string;
    updatedAt: string;
    atsScore: number | null;
    templateId: string;
}

interface UserData {
    id: string;
    name: string;
    email: string;
    role: string;
}

export default function DashboardPage() {
    const router = useRouter();
    const [user, setUser] = useState<UserData | null>(null);
    const [resumes, setResumes] = useState<Resume[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [userRes, resumesRes] = await Promise.all([
                fetch('/api/auth/me'),
                fetch('/api/resumes')
            ]);

            const userData = await userRes.json();
            if (userRes.status === 401) {
                router.push('/login');
                return;
            }

            if (userData.success) {
                setUser(userData.user);
            }

            if (resumesRes.ok) {
                const resumeData = await resumesRes.json();
                setResumes(resumeData);
            }
        } catch (error) {
            console.error('Fetch error:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = async () => {
        await fetch('/api/auth/logout', { method: 'POST' });
        router.push('/');
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this resume?')) return;

        try {
            const res = await fetch(`/api/resumes/${id}`, { method: 'DELETE' });
            if (res.ok) {
                setResumes(resumes.filter(r => r.id !== id));
            }
        } catch (error) {
            console.error('Delete error:', error);
        }
    };

    if (loading) {
        return (
            <>
                <Navbar />
                <main className="min-h-screen bg-slate-50 py-12">
                    <div className="container mx-auto px-6">
                        <div className="animate-pulse space-y-6">
                            <div className="h-10 bg-slate-200 rounded w-48" />
                            <div className="h-40 bg-slate-200 rounded-2xl" />
                        </div>
                    </div>
                </main>
                <Footer />
            </>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            <Navbar />

            <main className="flex-1 py-12">
                <div className="container mx-auto px-6">
                    {/* Header */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                        <div>
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-brand-blue text-[10px] font-bold uppercase tracking-wider mb-3">
                                <User size={12} /> Dashboard
                            </div>
                            <h1 className="text-3xl font-extrabold text-slate-900 mb-2">
                                Good Day, {user?.name.split(' ')[0]}!
                            </h1>
                            <p className="text-slate-500">You have {resumes.length} {resumes.length === 1 ? 'resume' : 'resumes'} in your collection.</p>
                        </div>
                        <div className="flex gap-3">
                            <Link href="/templates" className="flex items-center gap-2 bg-brand-blue text-white px-8 py-4 rounded-2xl font-bold hover:bg-blue-700 transition shadow-xl shadow-blue-200">
                                <Plus size={20} /> Build New Resume
                            </Link>
                            <button onClick={handleLogout} className="flex items-center gap-2 bg-white border border-slate-200 px-6 py-4 rounded-2xl font-bold hover:bg-slate-50 transition">
                                <LogOut size={20} /> Logout
                            </button>
                        </div>
                    </div>

                    {/* Resumes Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {resumes.length === 0 ? (
                            <div className="col-span-full bg-white rounded-3xl p-16 text-center border-2 border-dashed border-slate-200">
                                <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <FileText className="text-slate-300" size={32} />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-2">No resumes yet</h3>
                                <p className="text-slate-500 mb-8 max-w-sm mx-auto">Create your first professional resume with AI assistance in minutes.</p>
                                <Link href="/templates" className="inline-flex items-center gap-2 bg-brand-blue text-white px-8 py-4 rounded-2xl font-bold hover:bg-blue-700 transition">
                                    <Plus size={20} /> Get Started
                                </Link>
                            </div>
                        ) : (
                            resumes.map((resume) => (
                                <div key={resume.id} className="bg-white rounded-2xl shadow-sm border hover:shadow-md transition group overflow-hidden">
                                    <div className="aspect-[4/3] bg-slate-100 p-6 relative">
                                        <div className="w-full h-full bg-white shadow-sm rounded border p-4">
                                            <div className="h-2 w-1/2 bg-slate-100 mb-2" />
                                            <div className="space-y-1">
                                                <div className="h-1 w-full bg-slate-50" />
                                                <div className="h-1 w-full bg-slate-50" />
                                                <div className="h-1 w-2/3 bg-slate-50" />
                                            </div>
                                        </div>
                                        {resume.atsScore && (
                                            <div className="absolute top-4 right-4 bg-green-500 text-white text-[10px] font-bold px-2 py-1 rounded-full">
                                                ATS: {resume.atsScore}%
                                            </div>
                                        )}
                                        <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100 gap-3">
                                            <Link href={`/builder/${resume.id}`} className="bg-white text-slate-900 p-3 rounded-full hover:bg-brand-blue hover:text-white transition">
                                                <Edit3 size={20} />
                                            </Link>
                                            <button onClick={() => handleDelete(resume.id)} className="bg-white text-slate-900 p-3 rounded-full hover:bg-red-500 hover:text-white transition">
                                                <Trash2 size={20} />
                                            </button>
                                        </div>
                                    </div>
                                    <div className="p-5">
                                        <h2 className="font-bold text-slate-900 mb-1 group-hover:text-brand-blue transition">{resume.name}</h2>
                                        <div className="flex justify-between items-center text-xs text-slate-400">
                                            <span>Template: {resume.templateId}</span>
                                            <span>Edited {new Date(resume.updatedAt).toLocaleDateString()}</span>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
