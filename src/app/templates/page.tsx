import React from 'react';
import prisma from '@/lib/prisma';
import { Navbar, Footer } from '@/components';
import Link from 'next/link';
import { ArrowRight, Check, Sparkles } from 'lucide-react';

export default async function TemplatesPage() {
    const templates = await prisma.template.findMany({
        where: { isActive: true },
    });

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            <Navbar />

            <main className="flex-1 container mx-auto px-6 py-12">
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-brand-blue text-xs font-bold mb-4">
                        <Sparkles size={14} />
                        Professional & ATS-Friendly
                    </div>
                    <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Choose Your Resume Template</h1>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        Select a professional layout to get started. You can always change your template later in the builder.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {templates.map((template: any) => (
                        <Link
                            key={template.id}
                            href={`/builder/new?template=${template.id}`}
                            className="bg-white rounded-2xl overflow-hidden shadow-sm border hover:shadow-xl transition-all group flex flex-col"
                        >
                            <div className="aspect-[4/5] bg-slate-100 flex items-center justify-center p-8 relative overflow-hidden">
                                {/* Mock preview based on template ID */}
                                <div className="w-full h-full bg-white shadow-2xl rounded-sm border p-4 transform group-hover:scale-105 transition-transform">
                                    <div className="h-4 w-1/2 bg-slate-200 mb-2" />
                                    <div className="h-2 w-full bg-slate-100 mb-1" />
                                    <div className="h-2 w-3/4 bg-slate-100 mb-4" />
                                    <div className="space-y-1">
                                        <div className="h-1 w-full bg-slate-50" />
                                        <div className="h-1 w-full bg-slate-50" />
                                        <div className="h-1 w-5/6 bg-slate-50" />
                                    </div>
                                </div>
                                <div className="absolute inset-0 bg-brand-blue/0 group-hover:bg-brand-blue/10 transition-colors" />
                            </div>

                            <div className="p-6 flex-1 flex flex-col">
                                <div className="flex items-center justify-between mb-2">
                                    <h2 className="text-xl font-bold text-slate-900">{template.name}</h2>
                                    <span className="text-[10px] font-bold uppercase tracking-wider text-brand-blue bg-blue-50 px-2 py-1 rounded">
                                        {template.layout}
                                    </span>
                                </div>
                                <p className="text-slate-600 text-sm mb-6">{template.description}</p>

                                <ul className="space-y-2 mb-8 flex-1">
                                    {JSON.parse(template.features).slice(0, 3).map((feature: string, i: number) => (
                                        <li key={i} className="flex items-center gap-2 text-xs text-slate-500">
                                            <Check size={14} className="text-green-500" /> {feature}
                                        </li>
                                    ))}
                                </ul>

                                <div className="w-full flex items-center justify-center gap-2 bg-slate-900 text-white py-3 rounded-xl font-bold group-hover:bg-brand-blue transition">
                                    Use This Template <ArrowRight size={18} />
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </main>

            <Footer />
        </div>
    );
}
