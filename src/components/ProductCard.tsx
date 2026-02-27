'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ShoppingCart, Star, Eye } from 'lucide-react';

interface ProductCardProps {
    product: {
        id: string;
        title: string;
        slug: string;
        type: string;
        category: string;
        shortDescription: string;
        price: number;
        originalPrice?: number;
        previewImages: string[];
        isFeatured?: boolean;
    };
}

export default function ProductCard({ product }: ProductCardProps) {
    const discount = product.originalPrice
        ? Math.round((1 - product.price / product.originalPrice) * 100)
        : 0;

    const typeLabels: Record<string, string> = {
        CV_TEMPLATE: 'CV Template',
        BUSINESS_PLAN: 'Business Plan',
        TUTORIAL: 'Tutorial',
    };

    const typeColors: Record<string, string> = {
        CV_TEMPLATE: 'bg-blue-100 text-blue-700',
        BUSINESS_PLAN: 'bg-purple-100 text-purple-700',
        TUTORIAL: 'bg-pink-100 text-pink-700',
    };

    return (
        <div className="card group">
            {/* Image Container */}
            <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                {product.previewImages?.[0] ? (
                    <Image
                        src={product.previewImages[0]}
                        alt={product.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200">
                        <span className="text-4xl font-bold gradient-text">ME</span>
                    </div>
                )}

                {/* Badges */}
                <div className="absolute top-3 left-3 flex gap-2">
                    <span className={`px-2 py-1 rounded-lg text-xs font-medium ${typeColors[product.type]}`}>
                        {typeLabels[product.type]}
                    </span>
                    {discount > 0 && (
                        <span className="px-2 py-1 rounded-lg text-xs font-medium bg-red-500 text-white">
                            -{discount}%
                        </span>
                    )}
                </div>

                {product.isFeatured && (
                    <div className="absolute top-3 right-3">
                        <span className="flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium bg-yellow-400 text-yellow-900">
                            <Star className="w-3 h-3 fill-current" />
                            Featured
                        </span>
                    </div>
                )}

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                    <Link
                        href={`/products/${product.slug}`}
                        className="p-3 rounded-xl bg-white text-slate-900 hover:bg-brand-purple hover:text-white transition-colors"
                    >
                        <Eye className="w-5 h-5" />
                    </Link>
                    <button className="p-3 rounded-xl bg-white text-slate-900 hover:bg-brand-purple hover:text-white transition-colors">
                        <ShoppingCart className="w-5 h-5" />
                    </button>
                </div>
            </div>

            {/* Content */}
            <div className="p-5">
                <div className="text-xs text-slate-500 mb-2">{product.category}</div>
                <Link href={`/products/${product.slug}`}>
                    <h3 className="font-semibold text-slate-900 mb-2 line-clamp-2 hover:text-brand-purple transition-colors">
                        {product.title}
                    </h3>
                </Link>
                <p className="text-sm text-slate-600 mb-4 line-clamp-2">
                    {product.shortDescription}
                </p>

                {/* Price */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <span className="text-xl font-bold gradient-text">
                            GHS {product.price}
                        </span>
                        {product.originalPrice && (
                            <span className="text-sm text-slate-400 line-through">
                                GHS {product.originalPrice}
                            </span>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
