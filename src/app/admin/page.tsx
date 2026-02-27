'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
    LayoutDashboard,
    Package,
    ShoppingCart,
    Users,
    DollarSign,
    TrendingUp,
    Plus,
    LogOut,
} from 'lucide-react';

interface Stats {
    totalUsers: number;
    totalProducts: number;
    totalPayments: number;
    totalRevenue: number;
    salesByType: { _id: string; count: number; revenue: number }[];
}

interface RecentPayment {
    id: string;
    amount: number;
    status: string;
    createdAt: string;
    user: { email: string; name: string };
    product: { title: string; type: string; price: number };
}

export default function AdminDashboardPage() {
    const router = useRouter();
    const [stats, setStats] = useState<Stats | null>(null);
    const [recentPayments, setRecentPayments] = useState<RecentPayment[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const response = await fetch('/api/admin/stats');

            if (response.status === 403) {
                router.push('/dashboard');
                return;
            }

            const data = await response.json();

            if (data.success) {
                setStats(data.stats);
                setRecentPayments(data.recentPayments);
            }
        } catch (error) {
            console.error('Failed to fetch stats:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = async () => {
        await fetch('/api/auth/logout', { method: 'POST' });
        router.push('/');
    };

    const typeLabels: Record<string, string> = {
        CV_TEMPLATE: 'CV Templates',
        BUSINESS_PLAN: 'Business Plans',
        TUTORIAL: 'Tutorials',
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-100 flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-purple" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-100">
            {/* Sidebar */}
            <aside className="fixed left-0 top-0 h-full w-64 bg-slate-900 text-white p-6">
                <div className="flex items-center gap-3 mb-8">
                    <div className="w-10 h-10 rounded-xl bg-gradient-brand flex items-center justify-center">
                        <span className="font-bold">ME</span>
                    </div>
                    <div>
                        <h1 className="font-bold">MADE EASY</h1>
                        <p className="text-xs text-slate-400">Admin Panel</p>
                    </div>
                </div>

                <nav className="space-y-2">
                    <Link
                        href="/admin"
                        className="flex items-center gap-3 px-4 py-3 rounded-lg bg-brand-purple/20 text-white"
                    >
                        <LayoutDashboard className="w-5 h-5" />
                        Dashboard
                    </Link>
                    <Link
                        href="/admin/products"
                        className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/10 transition-colors"
                    >
                        <Package className="w-5 h-5" />
                        Products
                    </Link>
                    <Link
                        href="/admin/orders"
                        className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/10 transition-colors"
                    >
                        <ShoppingCart className="w-5 h-5" />
                        Orders
                    </Link>
                    <Link
                        href="/admin/users"
                        className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/10 transition-colors"
                    >
                        <Users className="w-5 h-5" />
                        Users
                    </Link>
                </nav>

                <div className="absolute bottom-6 left-6 right-6">
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 px-4 py-3 rounded-lg w-full hover:bg-white/10 transition-colors"
                    >
                        <LogOut className="w-5 h-5" />
                        Logout
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="ml-64 p-8">
                <div className="flex items-center justify-between mb-8">
                    <h1 className="text-2xl font-bold text-slate-900">Dashboard Overview</h1>
                    <Link href="/admin/products/new" className="btn btn-primary">
                        <Plus className="w-5 h-5 mr-2" />
                        Add Product
                    </Link>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <div className="bg-white rounded-xl p-6 shadow-sm">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-slate-500 text-sm">Total Revenue</p>
                                <p className="text-2xl font-bold text-slate-900">
                                    GHS {stats?.totalRevenue || 0}
                                </p>
                            </div>
                            <div className="p-3 rounded-xl bg-green-100">
                                <DollarSign className="w-6 h-6 text-green-600" />
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-xl p-6 shadow-sm">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-slate-500 text-sm">Total Sales</p>
                                <p className="text-2xl font-bold text-slate-900">
                                    {stats?.totalPayments || 0}
                                </p>
                            </div>
                            <div className="p-3 rounded-xl bg-blue-100">
                                <TrendingUp className="w-6 h-6 text-blue-600" />
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-xl p-6 shadow-sm">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-slate-500 text-sm">Products</p>
                                <p className="text-2xl font-bold text-slate-900">
                                    {stats?.totalProducts || 0}
                                </p>
                            </div>
                            <div className="p-3 rounded-xl bg-purple-100">
                                <Package className="w-6 h-6 text-purple-600" />
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-xl p-6 shadow-sm">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-slate-500 text-sm">Users</p>
                                <p className="text-2xl font-bold text-slate-900">
                                    {stats?.totalUsers || 0}
                                </p>
                            </div>
                            <div className="p-3 rounded-xl bg-orange-100">
                                <Users className="w-6 h-6 text-orange-600" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sales by Type */}
                <div className="grid lg:grid-cols-2 gap-6 mb-8">
                    <div className="bg-white rounded-xl p-6 shadow-sm">
                        <h2 className="text-lg font-semibold text-slate-900 mb-4">
                            Sales by Product Type
                        </h2>
                        <div className="space-y-4">
                            {stats?.salesByType?.map((item) => (
                                <div key={item._id} className="flex items-center justify-between">
                                    <span className="text-slate-600">{typeLabels[item._id] || item._id}</span>
                                    <div className="text-right">
                                        <span className="font-semibold text-slate-900">{item.count} sales</span>
                                        <span className="text-slate-500 ml-2">• GHS {item.revenue}</span>
                                    </div>
                                </div>
                            ))}
                            {(!stats?.salesByType || stats.salesByType.length === 0) && (
                                <p className="text-slate-500 text-center py-4">No sales yet</p>
                            )}
                        </div>
                    </div>

                    {/* Recent Orders */}
                    <div className="bg-white rounded-xl p-6 shadow-sm">
                        <h2 className="text-lg font-semibold text-slate-900 mb-4">
                            Recent Orders
                        </h2>
                        <div className="space-y-4">
                            {recentPayments?.map((payment) => (
                                <div key={payment.id} className="flex items-center justify-between">
                                    <div>
                                        <p className="font-medium text-slate-900">
                                            {payment.product?.title}
                                        </p>
                                        <p className="text-sm text-slate-500">
                                            {payment.user?.email}
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-semibold text-green-600">
                                            GHS {payment.amount}
                                        </p>
                                        <p className="text-xs text-slate-400">
                                            {new Date(payment.createdAt).toLocaleDateString()}
                                        </p>
                                    </div>
                                </div>
                            ))}
                            {recentPayments?.length === 0 && (
                                <p className="text-slate-500 text-center py-4">No orders yet</p>
                            )}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
