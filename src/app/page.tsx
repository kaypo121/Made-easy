import Link from 'next/link';
import { ArrowRight, FileText, Briefcase, BookOpen, CheckCircle, Zap, Shield, Download, Sparkles } from 'lucide-react';
import { Navbar, Footer } from '@/components';

export default function HomePage() {
    const features = [
        {
            icon: <Zap className="w-6 h-6" />,
            title: 'Instant Download',
            description: 'Get your files immediately after payment. No waiting.',
        },
        {
            icon: <Shield className="w-6 h-6" />,
            title: 'Secure Payments',
            description: 'Pay safely with Paystack. Your data is protected.',
        },
        {
            icon: <Download className="w-6 h-6" />,
            title: 'Quality Templates',
            description: 'Professionally designed templates that get results.',
        },
    ];

    const categories = [
        {
            icon: <FileText className="w-8 h-8" />,
            title: 'CV Templates',
            description: 'Stand out from the crowd with professional CV designs',
            href: '/products?type=CV_TEMPLATE',
            color: 'from-blue-500 to-blue-600',
        },
        {
            icon: <Briefcase className="w-8 h-8" />,
            title: 'Business Plans',
            description: 'Launch your business with investor-ready plans',
            href: '/products?type=BUSINESS_PLAN',
            color: 'from-purple-500 to-purple-600',
        },
        {
            icon: <BookOpen className="w-8 h-8" />,
            title: 'Tutorials',
            description: 'Learn essential skills with our comprehensive guides',
            href: '/products?type=TUTORIAL',
            color: 'from-pink-500 to-pink-600',
        },
    ];

    const testimonials = [
        {
            name: 'Kwame Asante',
            role: 'Marketing Manager',
            content: 'Got my dream job thanks to the executive CV template. It really made my application stand out!',
        },
        {
            name: 'Ama Mensah',
            role: 'Entrepreneur',
            content: 'The restaurant business plan template saved me weeks of work. Very comprehensive and professional.',
        },
        {
            name: 'Kofi Osei',
            role: 'Fresh Graduate',
            content: 'As a fresh graduate, the CV writing tutorial was exactly what I needed. Highly recommended!',
        },
    ];

    return (
        <>
            <Navbar />

            <main>
                {/* Hero Section */}
                <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
                    <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
                    <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-brand-blue/20 to-transparent" />

                    <div className="container-custom relative py-24 md:py-32">
                        <div className="max-w-3xl">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold mb-6 animate-fade-in">
                                <Sparkles size={14} />
                                Powered by Gemini AI
                            </div>
                            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 animate-fade-in">
                                Land Your Dream Job with{' '}
                                <span className="gradient-text">AI Precision</span>
                            </h1>
                            <p className="text-lg md:text-xl text-slate-300 mb-8 animate-slide-up">
                                Build a professional, ATS-optimized resume in minutes. Get real-time AI feedback and professional templates that help you stand out.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 animate-slide-up">
                                <Link href="/templates" className="btn btn-primary">
                                    Create My Resume
                                    <ArrowRight className="w-5 h-5 ml-2" />
                                </Link>
                                <Link href="/#features" className="btn btn-outline border-white/30 text-white hover:bg-white/10">
                                    How it Works
                                </Link>
                            </div>

                            {/* Trust Badges */}
                            <div className="mt-12 flex flex-wrap items-center gap-6 text-slate-400">
                                <div className="flex items-center gap-2">
                                    <CheckCircle className="w-5 h-5 text-green-400" />
                                    <span>ATS-Friendly</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <CheckCircle className="w-5 h-5 text-green-400" />
                                    <span>AI Analysis</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <CheckCircle className="w-5 h-5 text-green-400" />
                                    <span>Instant PDF Export</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Features Section */}
                <section id="features" className="section-padding bg-white">
                    <div className="container-custom">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                                Smarter Way to Build Your Career
                            </h2>
                            <p className="text-slate-600 max-w-2xl mx-auto">
                                Our AI-powered platform provides everything you need to create a winning resume.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8">
                            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-lg transition-all">
                                <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center mb-6">
                                    <Sparkles size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-3">AI Content Analysis</h3>
                                <p className="text-slate-600 text-sm leading-relaxed">
                                    Get real-time feedback on your content. Our AI analyzes your experience and suggests professional improvements to make your resume shine.
                                </p>
                            </div>
                            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-lg transition-all">
                                <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center mb-6">
                                    <Zap size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-3">ATS Optimization</h3>
                                <p className="text-slate-600 text-sm leading-relaxed">
                                    Stop being filtered out. Our templates are specifically designed to be read perfectly by Applicant Tracking Systems (ATS).
                                </p>
                            </div>
                            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-lg transition-all">
                                <div className="w-12 h-12 rounded-xl bg-pink-100 text-pink-600 flex items-center justify-center mb-6">
                                    <Download size={24} />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-3">One-Click Export</h3>
                                <p className="text-slate-600 text-sm leading-relaxed">
                                    Instantly download your resume in print-ready PDF format. Choose between Modern and Classic layouts to suit your industry.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="section-padding bg-gradient-to-r from-brand-blue via-brand-purple to-brand-pink">
                    <div className="container-custom text-center">
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                            Ready to Land Your Next Big Role?
                        </h2>
                        <p className="text-white/80 mb-8 max-w-xl mx-auto">
                            Join thousands of professionals who improved their hireability with our AI resume builder.
                        </p>
                        <Link
                            href="/templates"
                            className="btn bg-white text-brand-purple hover:bg-slate-100 text-lg py-4 px-10"
                        >
                            Start Building Now
                            <ArrowRight className="w-5 h-5 ml-2" />
                        </Link>
                    </div>
                </section>
            </main>

            <Footer />
        </>
    );
}
