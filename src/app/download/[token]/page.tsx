'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Download, Clock, CheckCircle, XCircle, Loader2 } from 'lucide-react';
import { Navbar, Footer } from '@/components';

export default function DownloadPage() {
    const params = useParams();
    const router = useRouter();
    const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
    const [downloadUrl, setDownloadUrl] = useState('');
    const [remainingDownloads, setRemainingDownloads] = useState(0);
    const [expiresAt, setExpiresAt] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        fetchDownloadInfo();
    }, [params.token]);

    const fetchDownloadInfo = async () => {
        try {
            const response = await fetch(`/api/downloads/${params.token}`);
            const data = await response.json();

            if (response.status === 401) {
                router.push('/login?redirect=' + encodeURIComponent(window.location.pathname));
                return;
            }

            if (data.success) {
                setStatus('ready');
                setDownloadUrl(data.downloadUrl);
                setRemainingDownloads(data.remainingDownloads);
                setExpiresAt(new Date(data.expiresAt).toLocaleDateString());
            } else {
                setStatus('error');
                setError(data.error || 'Failed to access download');
            }
        } catch (err) {
            setStatus('error');
            setError('Something went wrong. Please try again.');
        }
    };

    const handleDownload = () => {
        if (downloadUrl) {
            window.open(downloadUrl, '_blank');
            // Refresh to update remaining downloads
            setTimeout(() => fetchDownloadInfo(), 1000);
        }
    };

    return (
        <>
            <Navbar />

            <main className="min-h-screen bg-slate-50 flex items-center justify-center py-12 px-4">
                <div className="w-full max-w-md">
                    <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
                        {status === 'loading' && (
                            <>
                                <Loader2 className="w-16 h-16 text-brand-purple mx-auto mb-4 animate-spin" />
                                <h1 className="text-xl font-bold text-slate-900">Preparing Download</h1>
                                <p className="text-slate-600 mt-2">Please wait...</p>
                            </>
                        )}

                        {status === 'ready' && (
                            <>
                                <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                                    <CheckCircle className="w-12 h-12 text-green-500" />
                                </div>
                                <h1 className="text-2xl font-bold text-slate-900 mb-2">Download Ready</h1>
                                <p className="text-slate-600 mb-8">Your file is ready to download</p>

                                <button
                                    onClick={handleDownload}
                                    className="w-full btn btn-primary py-4 mb-6"
                                >
                                    <Download className="w-5 h-5 mr-2" />
                                    Download File
                                </button>

                                <div className="bg-slate-50 rounded-xl p-4 text-left">
                                    <div className="flex items-center gap-3 mb-2">
                                        <Clock className="w-4 h-4 text-slate-400" />
                                        <span className="text-sm text-slate-600">
                                            Expires: {expiresAt}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <Download className="w-4 h-4 text-slate-400" />
                                        <span className="text-sm text-slate-600">
                                            Remaining downloads: {remainingDownloads}
                                        </span>
                                    </div>
                                </div>

                                <Link
                                    href="/dashboard"
                                    className="inline-block mt-6 text-brand-purple hover:underline"
                                >
                                    Go to Dashboard
                                </Link>
                            </>
                        )}

                        {status === 'error' && (
                            <>
                                <div className="w-20 h-20 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-6">
                                    <XCircle className="w-12 h-12 text-red-500" />
                                </div>
                                <h1 className="text-2xl font-bold text-slate-900 mb-2">Download Error</h1>
                                <p className="text-slate-600 mb-8">{error}</p>

                                <div className="flex flex-col gap-4">
                                    <Link href="/dashboard" className="btn btn-primary">
                                        Go to Dashboard
                                    </Link>
                                    <Link href="/contact" className="btn btn-secondary">
                                        Contact Support
                                    </Link>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </main>

            <Footer />
        </>
    );
}
