import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
    title: 'MADE EASY - Professional CV Templates, Business Plans & Tutorials',
    description: 'Get professional CV templates, business plans, and career tutorials. Make complex things easy with our premium digital products.',
    keywords: ['CV templates', 'business plans', 'tutorials', 'career', 'resume', 'Ghana'],
    openGraph: {
        title: 'MADE EASY - Professional Digital Products',
        description: 'Premium CV templates, business plans, and tutorials for your success.',
        type: 'website',
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body className="min-h-screen bg-slate-50">{children}</body>
        </html>
    );
}
