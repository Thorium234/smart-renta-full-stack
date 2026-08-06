'use client';

import { useState, useEffect } from 'react';
import { getProperties, getErrorMessage } from '@/lib/api';
import { Card } from '@/components/ui/Card';

export default function LandlordOverview() {
    const [stats, setStats] = useState({
        totalProperties: 0,
        vacantProperties: 0,
        totalExpectedRent: 0,
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        setLoading(true);
        setError(null);

        try {
            const { data: responseData } = await getProperties();
            const properties = Array.isArray(responseData.data) ? responseData.data : [];

            // Simple aggregation - backend should provide these stats
            const totalExpectedRent = properties.reduce((acc: number, p: any) => acc + (p.total_rent || 0), 0);
            const vacantProperties = properties.filter((p: any) => p.vacancy).length;

            setStats({
                totalProperties: properties.length,
                vacantProperties,
                totalExpectedRent,
            });
        } catch (err) {
            const message = getErrorMessage(err);
            setError(message);
            console.error('Failed to load dashboard stats:', err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand mx-auto mb-4"></div>
                    <p className="text-slate-500">Loading dashboard...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6">
                <h3 className="text-red-800 font-bold mb-2">Failed to Load Dashboard</h3>
                <p className="text-red-600 text-sm">{error}</p>
                <button
                    onClick={fetchStats}
                    className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                >
                    Retry
                </button>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-3xl font-black text-text-primary tracking-tight">
                    Landlord <span className="text-brand">Dashboard</span>
                </h2>
                <p className="text-sm text-text-muted mt-1.5 font-medium">Real-time properties & occupancy metrics</p>
            </div>

            {/* Performance KPIs */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card
                    title="KES "
                    subtitle="Expected Monthly Revenue"
                    icon="💰"
                    badge={stats.totalExpectedRent > 0 ? 'Active' : 'Pending'}
                    badgeVariant={stats.totalExpectedRent > 0 ? 'emerald' : 'amber'}
                >
                    <p className="text-2xl font-bold text-brand mt-2">{stats.totalExpectedRent.toLocaleString()}</p>
                </Card>

                <Card
                    title={stats.totalProperties.toString()}
                    subtitle="Total Properties"
                    icon="🏢"
                    badge="Portfolio"
                    badgeVariant="blue"
                >
                    <p className="text-sm font-medium text-text-secondary mt-2">Active Listings</p>
                </Card>

                <Card
                    title={stats.vacantProperties.toString()}
                    subtitle="Available Inventory"
                    icon="🏠"
                    badge={stats.vacantProperties > 0 ? 'Grow Now' : 'Full'}
                    badgeVariant={stats.vacantProperties > 0 ? 'emerald' : 'amber'}
                >
                    <p className="text-sm font-medium text-text-secondary mt-2">Ready Units</p>
                </Card>
            </div>

            {/* Visual Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-2 min-h-[400px]" title="Revenue Trajectory" icon="📈">
                    <div className="h-64 flex flex-col justify-end gap-2 mt-4">
                        <div className="flex items-baseline gap-4 w-full">
                            {[40, 70, 45, 90, 65, 85, 100].map((h, i) => (
                                <div key={i} className="flex-1 bg-brand/10 rounded-t-xl group relative cursor-help transition-all hover:bg-brand/20" style={{ height: `${h}%` }}>
                                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-primary text-white px-2 py-1 rounded text-[10px] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10 font-semibold">
                                        Week {i + 1}: KES {(h * 1000).toLocaleString()}
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="flex justify-between text-[10px] font-bold text-text-muted uppercase tracking-wider mt-4">
                            <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                        </div>
                    </div>
                </Card>

                <Card title="Property Status" icon="🏗️">
                    <div className="space-y-4 mt-4">
                        <div className="flex justify-between items-center bg-surface p-4 rounded-xl border border-surface-border">
                            <span className="text-sm font-semibold text-text-secondary">Total Properties</span>
                            <span className="text-lg font-bold text-brand">{stats.totalProperties}</span>
                        </div>
                        <div className="flex justify-between items-center bg-surface p-4 rounded-xl border border-surface-border">
                            <span className="text-sm font-semibold text-text-secondary">With Vacancies</span>
                            <span className="text-lg font-bold text-success">{stats.vacantProperties}</span>
                        </div>
                        <div className="flex justify-between items-center bg-surface p-4 rounded-xl border border-surface-border">
                            <span className="text-sm font-semibold text-text-secondary">Expected Revenue</span>
                            <span className="text-lg font-bold text-primary">KES {stats.totalExpectedRent.toLocaleString()}</span>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
}
