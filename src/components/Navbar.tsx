'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { Menu, X, ShoppingBag, User, Search } from 'lucide-react';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { href: '/templates', label: 'Templates' },
        { href: '/#features', label: 'Features' },
        { href: '/dashboard', label: 'My Resumes' },
        { href: '/blog', label: 'Career Blog' },
    ];

    return (
        <nav className="sticky top-0 z-50 glass border-b border-slate-200/50">
            <div className="container-custom">
                <div className="flex items-center justify-between h-16 md:h-20">
                    {/* Logo */}
                    <Link href="/" className="flex items-center">
                        <div className="relative h-14 w-40">
                            <Image 
                                src="/logo.png" 
                                alt="Made Easy Logo" 
                                fill
                                className="object-contain"
                                priority
                            />
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="text-slate-600 hover:text-brand-purple transition-colors font-medium"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-3">
                        <button className="p-2 rounded-lg hover:bg-slate-100 transition-colors">
                            <Search className="w-5 h-5 text-slate-600" />
                        </button>
                        <Link
                            href="/dashboard"
                            className="p-2 rounded-lg hover:bg-slate-100 transition-colors hidden sm:block"
                        >
                            <ShoppingBag className="w-5 h-5 text-slate-600" />
                        </Link>
                        <Link
                            href="/login"
                            className="btn btn-primary text-sm py-2 px-4"
                        >
                            <User className="w-4 h-4 mr-2" />
                            Login
                        </Link>

                        {/* Mobile menu button */}
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="p-2 rounded-lg hover:bg-slate-100 transition-colors md:hidden"
                        >
                            {isOpen ? (
                                <X className="w-6 h-6 text-slate-600" />
                            ) : (
                                <Menu className="w-6 h-6 text-slate-600" />
                            )}
                        </button>
                    </div>
                </div>

                {/* Mobile Navigation */}
                {isOpen && (
                    <div className="md:hidden py-4 border-t border-slate-200">
                        <div className="flex flex-col gap-2">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="px-4 py-3 rounded-lg text-slate-600 hover:bg-slate-100 hover:text-brand-purple transition-colors font-medium"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
}
