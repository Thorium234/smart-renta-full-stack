'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { getProperties, getPropertyTenants, deleteTenant, getErrorMessage } from '@/lib/api';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import TenantForm from '@/components/forms/tenant/TenantForm';

export default function TenantsListPage() {
    const router = useRouter();
    const [tenants, setTenants] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');

    // Edit Modal State
    const [editingTenant, setEditingTenant] = useState<any>(null);

    useEffect(() => {
        fetchTenants();
    }, []);

    const fetchTenants = async () => {
        setLoading(true);
        try {
            // 1. Fetch all properties first
            const { data: propData } = await getProperties();
            const properties = propData.data || [];

            // 2. Fetch tenants for each property
            const allTenants: any[] = [];

            await Promise.all(properties.map(async (p: any) => {
                try {
                    const { data: tenantData } = await getPropertyTenants(p.id);
                    // Tenant data is returned as a direct array from the backend
                    const normalizedTenants = Array.isArray(tenantData) ? tenantData : [];

                    const propertyTenants = normalizedTenants.map((t: any) => ({
                        ...t,
                        property_id: p.id
                    }));
                    allTenants.push(...propertyTenants);
                } catch (e) {
                    console.warn(`Failed to fetch tenants for property ${p.id}`, e);
                }
            }));

            setTenants(allTenants);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const filteredTenants = tenants.filter(t =>
        t.tenant_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.unit_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (t.payment_no1 && t.payment_no1.includes(searchQuery))
    );

    const handleDeleteTenant = async (id: number, propertyId: number) => {
        if (!propertyId) {
            toast.error("Error", { description: "Missing property context for this tenant." });
            return;
        }
        if (confirm("⚠️ Remove this tenant? This will also mark their unit as VACANT and delete their profile. This cannot be undone.")) {
            try {
                await deleteTenant(propertyId, id);
                toast.success('Tenant removed', {
                    description: 'The resident profile has been deleted and the unit marked as vacant.'
                });
                fetchTenants();
            } catch (err) {
                toast.error('Action failed', {
                    description: 'Could not remove tenant. This might be due to pending financial records.'
                });
            }
        }
    };

    const viewHistory = (tenantId: number) => {
        router.push(`/dashboard/landlord/tenants/${tenantId}`);
    };

    return (
        <div className="space-y-10 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div>
                    <h2 className="text-4xl font-black text-slate-800 tracking-tighter">Tenants</h2>
                    <p className="text-slate-500 font-medium">Manage your tenants and their financial standing</p>
                </div>
                <div className="flex items-center gap-4 w-full md:w-auto">
                    <div className="w-full md:w-64">
                        <Input
                            placeholder="Search tenants..."
                            icon="🔍"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <Button
                        onClick={() => router.push('/dashboard/landlord/tenants/new')}
                        variant="primary"
                        size="lg"
                        leftIcon={<span>👤</span>}
                        className="shrink-0"
                    >
                        Register Tenant
                    </Button>
                </div>
            </div>

            {/* Edit Tenant Modal - Proper layering and centering */}
            {editingTenant && (
                <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm overflow-y-auto">
                    <div className="min-h-screen px-4 py-8 flex items-center justify-center">
                        <div className="w-full max-w-3xl">
                            <TenantForm
                                mode="edit"
                                initialData={editingTenant}
                                onSuccess={() => {
                                    setEditingTenant(null);
                                    fetchTenants();
                                }}
                                onCancel={() => setEditingTenant(null)}
                            />
                        </div>
                    </div>
                </div>
            )}

            {/* Tenants Table */}
            <Card className="overflow-hidden border-none shadow-2xl">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-surface border-b border-surface-border text-left text-[11px] uppercase font-black text-text-muted tracking-widest">
                                <th className="py-6 px-8">Tenant Details</th>
                                <th className="py-6 px-8 text-center">Assigned Unit</th>
                                <th className="py-6 px-8 text-right">Outstanding Balance</th>
                                <th className="py-6 px-8 text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-surface-border">
                            {filteredTenants.map(t => (
                                <tr key={t.id} className="group hover:bg-surface/50 transition-colors">
                                    <td className="py-6 px-8">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-2xl bg-brand/5 text-brand flex items-center justify-center font-bold text-lg">
                                                {t.tenant_name.charAt(0)}
                                            </div>
                                            <div>
                                                <p className="font-black text-text-primary text-lg leading-none mb-1">{t.tenant_name}</p>
                                                <p className="text-xs text-text-muted font-bold uppercase tracking-tighter">Phone: {t.payment_no1}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-6 px-8 text-center">
                                        <span className="px-4 py-1.5 rounded-full bg-surface text-xs font-black text-text-secondary">
                                            {t.unit_name}
                                        </span>
                                    </td>
                                    <td className="py-6 px-8 text-right">
                                        <p className={`font-black text-xl ${t.balance > 0 ? 'text-warning' : 'text-success'}`}>
                                            {t.balance > 0 ? `+KES ${t.balance.toLocaleString()}` : 'Cleared'}
                                        </p>
                                    </td>
                                    <td className="py-6 px-8 text-center">
                                        <div className="flex justify-center gap-2">
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={() => setEditingTenant(t)}
                                            >
                                                EDIT
                                            </Button>
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                className="text-red-500 hover:bg-red-50 hover:text-red-600"
                                                onClick={() => handleDeleteTenant(t.id, t.property_id)}
                                            >
                                                DEL
                                            </Button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {tenants.length === 0 && !loading && (
                                <tr>
                                    <td colSpan={4} className="py-20 text-center text-slate-400 font-bold italic">
                                        No tenants registered yet. Start by adding your first tenant.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
}

// Forced refresh commit - Feb 4 13:58
