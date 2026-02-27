'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle, XCircle, Download, Loader2 } from 'lucide-react';
import { Navbar, Footer } from '@/components';

function VerifyContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const reference = searchParams.get('reference');

    const [status, setStatus] = useState<'loading' | 'success' | 'failed'>('loading');
    const [downloadToken, setDownloadToken] = useState('');
    const [message, setMessage] = useState('');

    useEffect(() => {
        if (reference) {
            verifyPayment();
        }
    }, [reference]);

    const verifyPayment = async () => {
        try {
            const response = await fetch(`/api/payments/verify?reference=${reference}`);
            const data = await response.json();

            if (data.success && data.status === 'completed') {
                setStatus('success');
                setDownloadToken(data.downloadToken);
                setMessage('Payment successful! Your download is ready.');
            } else {
                setStatus('failed');
                setMessage(data.message || 'Payment verification failed');
            }
        } catch (error) {
            setStatus('failed');
            setMessage('Failed to verify payment. Please contact support.');
        }
    };

    if (!reference) {
        return (
            <div className="text-center py-16">
                <XCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
                <h1 className="text-2xl font-bold text-slate-900 mb-2">Invalid Request</h1>
                <p className="text-slate-600 mb-6">No payment reference found.</p>
                <Link href="/products" className="btn btn-primary">
                    Browse Products
                </Link>
            </div>
        );
    }

    return (
        <div className="text-center py-16">
            {status === 'loading' && (
                <>
                    <Loader2 className="w-16 h-16 text-brand-purple mx-auto mb-4 animate-spin" />
                    <h1 className="text-2xl font-bold text-slate-900 mb-2">Verifying Payment</h1>
                    <p className="text-slate-600">Please wait while we confirm your payment...</p>
                </>
            )}

            {status === 'success' && (
                <>
                    <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                        <CheckCircle className="w-12 h-12 text-green-500" />
                    </div>
                    <h1 className="text-3xl font-bold text-slate-900 mb-2">Payment Successful!</h1>
                    <p className="text-slate-600 mb-8">{message}</p>

                    <div className="bg-slate-50 rounded-2xl p-8 max-w-md mx-auto mb-8">
                        <p className="text-sm text-slate-500 mb-4">Your download is ready</p>
                        <Link
                            href={`/download/${downloadToken}`}
                            className="btn btn-primary w-full py-4"
                        >
                            <Download className="w-5 h-5 mr-2" />
                            Download Now
                        </Link>
                        <p className="text-xs text-slate-400 mt-4">
                            This link is valid for 7 days and allows up to 5 downloads.
                        </p>
                    </div>

                    <Link href="/dashboard" className="text-brand-purple hover:underline">
                        Go to Dashboard
                    </Link>
                </>
            )}

            {status === 'failed' && (
                <>
                    <div className="w-20 h-20 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-6">
                        <XCircle className="w-12 h-12 text-red-500" />
                    </div>
                    <h1 className="text-3xl font-bold text-slate-900 mb-2">Payment Failed</h1>
                    <p className="text-slate-600 mb-8">{message}</p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/products" className="btn btn-primary">
                            Try Again
                        </Link>
                        <a href="mailto:support@madeeasy.com" className="btn btn-secondary">
                            Contact Support
                        </a>
                    </div>
                </>
            )}
        </div>
    );
}

export default function CheckoutVerifyPage() {
    return (
        <>
            <Navbar />
            <main className="min-h-screen bg-slate-50">
                <div className="container-custom py-12">
                    <Suspense fallback={
                        <div className="text-center py-16">
                            <Loader2 className="w-16 h-16 text-brand-purple mx-auto mb-4 animate-spin" />
                            <p className="text-slate-600">Loading...</p>
                        </div>
                    }>
                        <VerifyContent />
                    </Suspense>
                </div>
            </main>
            <Footer />
        </>
    );
}
