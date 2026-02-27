import Link from 'next/link';
import Image from 'next/image';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-slate-900 text-slate-300">
            <div className="container-custom py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Brand */}
                    <div>
                        <Link href="/" className="flex items-center mb-4">
                            <div className="relative h-12 w-32">
                                <Image 
                                    src="/logo.png" 
                                    alt="Made Easy Logo" 
                                    fill
                                    className="object-contain"
                                />
                            </div>
                        </Link>
                        <p className="text-slate-400 mb-6">
                            AI-powered resume builder designed to help you land your dream job with ATS-optimized templates and real-time expert feedback.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="p-2 rounded-lg bg-slate-800 hover:bg-brand-purple transition-colors">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href="#" className="p-2 rounded-lg bg-slate-800 hover:bg-brand-purple transition-colors">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href="#" className="p-2 rounded-lg bg-slate-800 hover:bg-brand-purple transition-colors">
                                <Instagram className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-semibold text-lg mb-4">Builder</h3>
                        <ul className="space-y-3">
                            <li>
                                <Link href="/templates" className="hover:text-brand-purple transition-colors">
                                    Resume Templates
                                </Link>
                            </li>
                            <li>
                                <Link href="/builder/new" className="hover:text-brand-purple transition-colors">
                                    Create Resume
                                </Link>
                            </li>
                            <li>
                                <Link href="/dashboard" className="hover:text-brand-purple transition-colors">
                                    My Dashboard
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h3 className="text-white font-semibold text-lg mb-4">Support</h3>
                        <ul className="space-y-3">
                            <li>
                                <Link href="/blog" className="hover:text-brand-purple transition-colors">
                                    Career Blog
                                </Link>
                            </li>
                            <li>
                                <Link href="/faq" className="hover:text-brand-purple transition-colors">
                                    FAQs
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact" className="hover:text-brand-purple transition-colors">
                                    Contact Us
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-white font-semibold text-lg mb-4">Contact Us</h3>
                        <ul className="space-y-3">
                            <li className="flex items-center gap-3">
                                <Mail className="w-5 h-5 text-brand-purple" />
                                <span>support@madeeasy.com</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="w-5 h-5 text-brand-purple" />
                                <span>+233 XX XXX XXXX</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <MapPin className="w-5 h-5 text-brand-purple" />
                                <span>Accra, Ghana</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-slate-500">
                        © {currentYear} MADE EASY. All rights reserved.
                    </p>
                    <div className="flex gap-6">
                        <Link href="#" className="text-slate-500 hover:text-white transition-colors">
                            Privacy Policy
                        </Link>
                        <Link href="#" className="text-slate-500 hover:text-white transition-colors">
                            Terms of Service
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
