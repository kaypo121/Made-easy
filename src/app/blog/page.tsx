import { Navbar, Footer, AdBanner } from '@/components';
import Link from 'next/link';
import { FileText, Briefcase, BookOpen } from 'lucide-react';

export const metadata = {
    title: 'Free Career & Business Resources | MADE EASY Blog',
    description: 'Free articles on CV writing, business planning, and career development. Get expert tips and guides.',
};

export default function BlogPage() {
    const articles = [
        {
            title: 'How to Write a CV That Gets Interviews',
            excerpt: 'Learn the essential tips and tricks for creating a CV that stands out from the crowd and lands you interviews.',
            category: 'Career Tips',
            icon: <FileText className="w-6 h-6" />,
            slug: 'how-to-write-cv',
            readTime: '5 min read',
        },
        {
            title: '10 Business Plan Mistakes to Avoid',
            excerpt: 'Avoid these common pitfalls when writing your business plan to increase your chances of success.',
            category: 'Business',
            icon: <Briefcase className="w-6 h-6" />,
            slug: 'business-plan-mistakes',
            readTime: '7 min read',
        },
        {
            title: 'Starting a Business in Ghana: Complete Guide',
            excerpt: 'Everything you need to know about starting and registering a business in Ghana.',
            category: 'Business',
            icon: <Briefcase className="w-6 h-6" />,
            slug: 'starting-business-ghana',
            readTime: '10 min read',
        },
        {
            title: 'Top Skills Employers Look For in 2024',
            excerpt: 'Discover the most in-demand skills that employers are looking for and how to develop them.',
            category: 'Career Tips',
            icon: <BookOpen className="w-6 h-6" />,
            slug: 'top-skills-2024',
            readTime: '4 min read',
        },
        {
            title: 'Cover Letter Writing Tips and Templates',
            excerpt: 'Master the art of writing compelling cover letters that complement your CV.',
            category: 'Career Tips',
            icon: <FileText className="w-6 h-6" />,
            slug: 'cover-letter-tips',
            readTime: '6 min read',
        },
        {
            title: 'How to Pitch Your Business to Investors',
            excerpt: 'Learn effective techniques for presenting your business idea to potential investors.',
            category: 'Business',
            icon: <Briefcase className="w-6 h-6" />,
            slug: 'pitch-to-investors',
            readTime: '8 min read',
        },
    ];

    return (
        <>
            <Navbar />

            <main className="min-h-screen bg-slate-50">
                {/* Header */}
                <section className="bg-gradient-to-r from-slate-900 to-slate-800 py-16">
                    <div className="container-custom text-center">
                        <h1 className="text-4xl font-bold text-white mb-4">
                            Free Resources & Guides
                        </h1>
                        <p className="text-slate-300 max-w-2xl mx-auto">
                            Expert advice on CV writing, business planning, and career development. Learn from the best and accelerate your success.
                        </p>
                    </div>
                </section>

                {/* Ad Banner */}
                <div className="container-custom py-6">
                    <AdBanner format="leaderboard" className="mx-auto" />
                </div>

                {/* Articles Grid */}
                <section className="container-custom py-12">
                    <div className="grid lg:grid-cols-4 gap-8">
                        {/* Main Content */}
                        <div className="lg:col-span-3">
                            <div className="grid md:grid-cols-2 gap-6">
                                {articles.map((article) => (
                                    <article
                                        key={article.slug}
                                        className="card p-6 hover:border-brand-purple/30"
                                    >
                                        <div className="flex items-center gap-2 mb-4">
                                            <span className="p-2 rounded-lg bg-brand-purple/10 text-brand-purple">
                                                {article.icon}
                                            </span>
                                            <span className="text-sm text-slate-500">{article.category}</span>
                                        </div>
                                        <h2 className="text-xl font-semibold text-slate-900 mb-3">
                                            {article.title}
                                        </h2>
                                        <p className="text-slate-600 mb-4 line-clamp-2">
                                            {article.excerpt}
                                        </p>
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm text-slate-400">{article.readTime}</span>
                                            <span className="text-brand-purple font-medium inline-flex items-center text-sm">
                                                Coming Soon
                                            </span>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        </div>

                        {/* Sidebar */}
                        <aside className="lg:col-span-1 space-y-6">
                            <AdBanner format="rectangle" />

                            <div className="bg-white rounded-xl p-6 shadow-sm">
                                <h3 className="font-semibold text-slate-900 mb-4">Categories</h3>
                                <div className="space-y-2">
                                    <Link
                                        href="/blog?category=career"
                                        className="block px-3 py-2 rounded-lg hover:bg-slate-100 text-slate-600"
                                    >
                                        Career Tips
                                    </Link>
                                    <Link
                                        href="/blog?category=business"
                                        className="block px-3 py-2 rounded-lg hover:bg-slate-100 text-slate-600"
                                    >
                                        Business Guides
                                    </Link>
                                    <Link
                                        href="/blog?category=tutorials"
                                        className="block px-3 py-2 rounded-lg hover:bg-slate-100 text-slate-600"
                                    >
                                        Tutorials
                                    </Link>
                                </div>
                            </div>

                            <div className="bg-gradient-brand rounded-xl p-6 text-white">
                                <h3 className="font-semibold mb-2">Need Help?</h3>
                                <p className="text-sm text-white/80 mb-4">
                                    Get professional templates to kickstart your career
                                </p>
                                <Link
                                    href="/products"
                                    className="inline-block px-4 py-2 rounded-lg bg-white text-brand-purple font-medium hover:bg-white/90 transition-colors"
                                >
                                    Browse Products
                                </Link>
                            </div>

                            <AdBanner format="rectangle" />
                        </aside>
                    </div>
                </section>
            </main>

            <Footer />
        </>
    );
}
