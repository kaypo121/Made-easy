'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ShoppingCart, Check, ChevronLeft, Download, Star, Shield } from 'lucide-react';
import { Navbar, Footer } from '@/components';

interface Product {
    id: string;
    title: string;
    slug: string;
    type: string;
    category: string;
    description: string;
    shortDescription: string;
    price: number;
    originalPrice?: number;
    previewImages: string[];
    whatIncluded: string[];
    tags: string[];
    isFeatured?: boolean;
}

export default function ProductDetailPage() {
    const params = useParams();
    const router = useRouter();
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [purchasing, setPurchasing] = useState(false);
    const [activeImage, setActiveImage] = useState(0);

    useEffect(() => {
        fetchProduct();
    }, [params.slug]);

    const fetchProduct = async () => {
        try {
            const response = await fetch(`/api/products/${params.slug}`);
            const data = await response.json();

            if (data.success) {
                setProduct(data.product);
            }
        } catch (error) {
            console.error('Failed to fetch product:', error);
        } finally {
            setLoading(false);
        }
    };

    const handlePurchase = async () => {
        if (!product) return;

        setPurchasing(true);
        try {
            const response = await fetch('/api/payments/initialize', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ productId: product.id }),
            });

            const data = await response.json();

            if (data.success && data.authorizationUrl) {
                // Redirect to Paystack
                window.location.href = data.authorizationUrl;
            } else if (response.status === 401) {
                // Redirect to login
                router.push('/login?redirect=' + encodeURIComponent(window.location.pathname));
            } else {
                alert(data.error || 'Failed to initialize payment');
            }
        } catch (error) {
            console.error('Purchase error:', error);
            alert('Something went wrong. Please try again.');
        } finally {
            setPurchasing(false);
        }
    };

    const typeLabels: Record<string, string> = {
        CV_TEMPLATE: 'CV Template',
        BUSINESS_PLAN: 'Business Plan',
        TUTORIAL: 'Tutorial',
    };

    if (loading) {
        return (
            <>
                <Navbar />
                <main className="min-h-screen bg-slate-50 py-12">
                    <div className="container-custom">
                        <div className="animate-pulse">
                            <div className="h-8 bg-slate-200 rounded w-48 mb-8" />
                            <div className="grid lg:grid-cols-2 gap-12">
                                <div className="aspect-[4/3] bg-slate-200 rounded-2xl" />
                                <div className="space-y-4">
                                    <div className="h-10 bg-slate-200 rounded w-3/4" />
                                    <div className="h-6 bg-slate-200 rounded w-1/2" />
                                    <div className="h-32 bg-slate-200 rounded" />
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
                <Footer />
            </>
        );
    }

    if (!product) {
        return (
            <>
                <Navbar />
                <main className="min-h-screen bg-slate-50 flex items-center justify-center">
                    <div className="text-center">
                        <h1 className="text-2xl font-bold text-slate-900 mb-4">Product Not Found</h1>
                        <Link href="/products" className="btn btn-primary">
                            Browse Products
                        </Link>
                    </div>
                </main>
                <Footer />
            </>
        );
    }

    const discount = product.originalPrice
        ? Math.round((1 - product.price / product.originalPrice) * 100)
        : 0;

    return (
        <>
            <Navbar />

            <main className="min-h-screen bg-slate-50">
                {/* Breadcrumb */}
                <div className="bg-white border-b">
                    <div className="container-custom py-4">
                        <Link
                            href="/products"
                            className="inline-flex items-center text-slate-600 hover:text-brand-purple transition-colors"
                        >
                            <ChevronLeft className="w-4 h-4 mr-1" />
                            Back to Products
                        </Link>
                    </div>
                </div>

                <div className="container-custom py-12">
                    <div className="grid lg:grid-cols-2 gap-12">
                        {/* Image Gallery */}
                        <div>
                            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 mb-4">
                                {product.previewImages?.length > 0 ? (
                                    <Image
                                        src={product.previewImages[activeImage]}
                                        alt={product.title}
                                        fill
                                        className="object-cover"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200">
                                        <span className="text-6xl font-bold gradient-text">ME</span>
                                    </div>
                                )}

                                {product.isFeatured && (
                                    <div className="absolute top-4 right-4">
                                        <span className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-medium bg-yellow-400 text-yellow-900">
                                            <Star className="w-4 h-4 fill-current" />
                                            Featured
                                        </span>
                                    </div>
                                )}
                            </div>

                            {/* Thumbnail Gallery */}
                            {product.previewImages?.length > 1 && (
                                <div className="flex gap-3">
                                    {product.previewImages.map((img, index) => (
                                        <button
                                            key={index}
                                            onClick={() => setActiveImage(index)}
                                            className={`relative w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${activeImage === index ? 'border-brand-purple' : 'border-transparent'
                                                }`}
                                        >
                                            <Image src={img} alt="" fill className="object-cover" />
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Product Info */}
                        <div>
                            <div className="inline-block px-3 py-1 rounded-lg bg-brand-purple/10 text-brand-purple text-sm font-medium mb-4">
                                {typeLabels[product.type]} • {product.category}
                            </div>

                            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                                {product.title}
                            </h1>

                            <p className="text-lg text-slate-600 mb-6">
                                {product.description}
                            </p>

                            {/* Price */}
                            <div className="flex items-center gap-4 mb-8">
                                <span className="text-4xl font-bold gradient-text">
                                    GHS {product.price}
                                </span>
                                {product.originalPrice && (
                                    <>
                                        <span className="text-xl text-slate-400 line-through">
                                            GHS {product.originalPrice}
                                        </span>
                                        <span className="px-2 py-1 rounded bg-red-100 text-red-600 text-sm font-medium">
                                            Save {discount}%
                                        </span>
                                    </>
                                )}
                            </div>

                            {/* What's Included */}
                            {product.whatIncluded?.length > 0 && (
                                <div className="mb-8">
                                    <h3 className="text-lg font-semibold text-slate-900 mb-4">
                                        What&apos;s Included:
                                    </h3>
                                    <ul className="space-y-3">
                                        {product.whatIncluded.map((item, index) => (
                                            <li key={index} className="flex items-start gap-3">
                                                <Check className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                                                <span className="text-slate-700">{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {/* Purchase Button */}
                            <button
                                onClick={handlePurchase}
                                disabled={purchasing}
                                className="w-full btn btn-primary text-lg py-4 mb-4"
                            >
                                {purchasing ? (
                                    'Processing...'
                                ) : (
                                    <>
                                        <ShoppingCart className="w-5 h-5 mr-2" />
                                        Buy Now - GHS {product.price}
                                    </>
                                )}
                            </button>

                            {/* Trust Badges */}
                            <div className="flex flex-wrap gap-4 text-sm text-slate-500">
                                <div className="flex items-center gap-2">
                                    <Download className="w-4 h-4 text-brand-purple" />
                                    Instant Download
                                </div>
                                <div className="flex items-center gap-2">
                                    <Shield className="w-4 h-4 text-brand-purple" />
                                    Secure Payment
                                </div>
                            </div>

                            {/* Tags */}
                            {product.tags?.length > 0 && (
                                <div className="mt-8 pt-8 border-t">
                                    <p className="text-sm text-slate-500 mb-3">Tags:</p>
                                    <div className="flex flex-wrap gap-2">
                                        {product.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-sm"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </>
    );
}
