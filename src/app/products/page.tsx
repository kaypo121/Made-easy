'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Filter, Grid, List, Search } from 'lucide-react';
import { Navbar, Footer, ProductCard, AdBanner } from '@/components';

interface Product {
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
}

function ProductsContent() {
    const searchParams = useSearchParams();
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedType, setSelectedType] = useState(searchParams.get('type') || '');
    const [selectedCategory, setSelectedCategory] = useState('');

    const productTypes = [
        { value: '', label: 'All Products' },
        { value: 'CV_TEMPLATE', label: 'CV Templates' },
        { value: 'BUSINESS_PLAN', label: 'Business Plans' },
        { value: 'TUTORIAL', label: 'Tutorials' },
    ];

    useEffect(() => {
        fetchProducts();
    }, [selectedType, selectedCategory, searchQuery]);

    const fetchProducts = async () => {
        setLoading(true);
        try {
            const params = new URLSearchParams();
            if (selectedType) params.append('type', selectedType);
            if (selectedCategory) params.append('category', selectedCategory);
            if (searchQuery) params.append('search', searchQuery);

            const response = await fetch(`/api/products?${params.toString()}`);
            const data = await response.json();

            if (data.success) {
                setProducts(data.products);
            }
        } catch (error) {
            console.error('Failed to fetch products:', error);
        } finally {
            setLoading(false);
        }
    };

    const getPageTitle = () => {
        const type = productTypes.find(t => t.value === selectedType);
        return type?.label || 'All Products';
    };

    return (
        <>
            <Navbar />

            <main className="min-h-screen bg-slate-50">
                {/* Page Header */}
                <section className="bg-gradient-to-r from-slate-900 to-slate-800 py-12">
                    <div className="container-custom">
                        <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
                            {getPageTitle()}
                        </h1>
                        <p className="text-slate-300">
                            {products.length} products available
                        </p>
                    </div>
                </section>

                {/* Ad Banner */}
                <div className="container-custom py-4">
                    <AdBanner format="leaderboard" className="mx-auto" />
                </div>

                <div className="container-custom py-8">
                    <div className="flex flex-col lg:flex-row gap-8">
                        {/* Sidebar Filters */}
                        <aside className="lg:w-64 shrink-0">
                            <div className="sticky top-24 space-y-6">
                                {/* Search */}
                                <div className="bg-white rounded-xl p-4 shadow-sm">
                                    <label className="label">Search</label>
                                    <div className="relative">
                                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                        <input
                                            type="text"
                                            placeholder="Search products..."
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                            className="input pl-10"
                                        />
                                    </div>
                                </div>

                                {/* Product Type Filter */}
                                <div className="bg-white rounded-xl p-4 shadow-sm">
                                    <label className="label flex items-center gap-2">
                                        <Filter className="w-4 h-4" />
                                        Product Type
                                    </label>
                                    <div className="space-y-2">
                                        {productTypes.map((type) => (
                                            <button
                                                key={type.value}
                                                onClick={() => setSelectedType(type.value)}
                                                className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${selectedType === type.value
                                                    ? 'bg-brand-purple text-white'
                                                    : 'hover:bg-slate-100 text-slate-700'
                                                    }`}
                                            >
                                                {type.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Sidebar Ad */}
                                <AdBanner format="rectangle" />
                            </div>
                        </aside>

                        {/* Products Grid */}
                        <div className="flex-1">
                            {/* Toolbar */}
                            <div className="flex items-center justify-between mb-6">
                                <p className="text-slate-600">
                                    Showing {products.length} products
                                </p>
                                <div className="flex items-center gap-2">
                                    <button
                                        onClick={() => setViewMode('grid')}
                                        className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-brand-purple text-white' : 'bg-white text-slate-600'}`}
                                    >
                                        <Grid className="w-5 h-5" />
                                    </button>
                                    <button
                                        onClick={() => setViewMode('list')}
                                        className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-brand-purple text-white' : 'bg-white text-slate-600'}`}
                                    >
                                        <List className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>

                            {/* Products */}
                            {loading ? (
                                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {[...Array(6)].map((_, i) => (
                                        <div key={i} className="bg-white rounded-2xl h-80 animate-pulse" />
                                    ))}
                                </div>
                            ) : products.length === 0 ? (
                                <div className="text-center py-16">
                                    <p className="text-slate-500 mb-4">No products found</p>
                                    <button
                                        onClick={() => {
                                            setSelectedType('');
                                            setSearchQuery('');
                                        }}
                                        className="btn btn-secondary"
                                    >
                                        Clear Filters
                                    </button>
                                </div>
                            ) : (
                                <div className={`grid gap-6 ${viewMode === 'grid' ? 'md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
                                    {products.map((product) => (
                                        <ProductCard key={product.id} product={product} />
                                    ))}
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

export default function ProductsPage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen bg-slate-50 flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-purple" />
            </div>
        }>
            <ProductsContent />
        </Suspense>
    );
}
