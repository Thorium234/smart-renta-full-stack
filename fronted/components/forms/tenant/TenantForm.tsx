'use client';

import { useState, useEffect, FormEvent } from 'react';
import { toast } from 'sonner';
import {
    getProperties,
    getUnits,
    postTenant as createTenant,
    updateTenant,
    getErrorMessage
} from '@/lib/api';
import { CreateTenantRequest, UpdateTenantRequest } from '@/types/api.types';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import FormBanner from '@/components/forms/FormBanner';

interface TenantFormProps {
    mode: 'create' | 'edit';
    initialData?: any;
    onSuccess: (id?: number) => void;
    onCancel: () => void;
}

export default function TenantForm({ mode, initialData, onSuccess, onCancel }: TenantFormProps) {
    const [properties, setProperties] = useState<any[]>([]);
    const [units, setUnits] = useState<any[]>([]);
    const [selectedProperty, setSelectedProperty] = useState<any>(null);
    const [selectedUnit, setSelectedUnit] = useState<any>(null);

    const [tenantForm, setTenantForm] = useState<CreateTenantRequest>({
        tenant_name: '',
        payment_no1: '',
        payment_no2: '',
        rent: 0
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [phoneError, setPhoneError] = useState('');

    useEffect(() => {
        if (mode === 'create') {
            loadProperties();
        } else if (mode === 'edit' && initialData) {
            setTenantForm({
                tenant_name: initialData.tenant_name || '',
                payment_no1: initialData.payment_no1 || '',
                payment_no2: initialData.payment_no2 || '',
                rent: initialData.rent || 0
            });
        }
    }, [mode, initialData]);

    const loadProperties = async () => {
        try {
            const { data: response } = await getProperties();
            setProperties(response.data || []);
        } catch (error) {
            console.error("Failed to load properties", error);
        }
    };

    const fetchUnits = async (propertyId: number) => {
        try {
            const { data: response } = await getUnits(propertyId);
            const allUnits = response.data || [];
            setUnits(allUnits);
        } catch (error) {
            console.error("Failed to fetch units", error);
        }
    };

    const validatePhone = (phone: string) => {
        const regex = /^(?:254|\+254|0)?(7|1)\d{8}$/;
        return regex.test(phone);
    };

    const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setTenantForm({ ...tenantForm, payment_no1: value });
        if (value && !validatePhone(value)) {
            setPhoneError('Invalid M-Pesa Number format');
        } else {
            setPhoneError('');
        }
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            if (mode === 'create') {
                if (!selectedUnit) {
                    setError('Please select a unit before submitting.');
                    setLoading(false);
                    return;
                }
                const { data: tenant } = await createTenant(selectedUnit.id, tenantForm);
                toast.success('Tenant Registered', {
                    description: `"${tenantForm.tenant_name}" is now assigned to ${selectedUnit.unit_name}. Rent tracking is active.`
                });
                onSuccess(tenant.id);
            } else {
                if (!initialData.property_id) {
                    setError('Cannot update tenant: Missing property context.');
                    setLoading(false);
                    return;
                }
                const updateData: UpdateTenantRequest = {
                    tenant_name: tenantForm.tenant_name,
                    payment_no1: tenantForm.payment_no1,
                    payment_no2: tenantForm.payment_no2,
                };
                await updateTenant(initialData.property_id, initialData.id, updateData);
                toast.success('Tenant Updated', {
                    description: `Profile changes for "${tenantForm.tenant_name}" have been saved.`
                });
                onSuccess(initialData.id);
            }
        } catch (err) {
            const message = getErrorMessage(err);
            setError(message);
            console.error('Tenant save failed:', err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Card
            title={mode === 'create' ? "Register Tenant" : "Edit Tenant"}
            subtitle={mode === 'create' ? "Assign a tenant to a vacant unit" : `Updating ${initialData?.tenant_name}`}
            icon="👤"
        >
            <form onSubmit={handleSubmit} className="space-y-6">
                {error && (
                    <FormBanner
                        variant="error"
                        title="Failed to save tenant"
                        message={error}
                        onDismiss={() => setError(null)}
                    />
                )}

                {/* Property & Unit Selection (Create Mode Only) */}
                {mode === 'create' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <Select
                            label="Select Property"
                            icon="🏢"
                            options={[
                                { value: '', label: '-- Choose Property --' },
                                ...properties.map(p => ({ value: p.id, label: p.title }))
                            ]}
                            value={selectedProperty?.id || ''}
                            onChange={(e) => {
                                const pid = Number(e.target.value);
                                const prop = properties.find(p => p.id === pid);
                                setSelectedProperty(prop);
                                setSelectedUnit(null);
                                if (pid) fetchUnits(pid);
                            }}
                            required
                            disabled={loading}
                        />

                        <Select
                            label="Select Vacant Unit"
                            icon="🔑"
                            options={[
                                { value: '', label: units.length > 0 ? '-- Choose Unit --' : '-- No Units Available --' },
                                ...units.map(u => ({ value: u.id, label: `${u.unit_name} (KES ${u.unit_price})` }))
                            ]}
                            value={selectedUnit?.id || ''}
                            onChange={(e) => {
                                const uid = Number(e.target.value);
                                const unit = units.find(u => u.id === uid);
                                if (unit) {
                                    setSelectedUnit(unit);
                                    setTenantForm({ ...tenantForm, rent: unit.unit_price });
                                }
                            }}
                            disabled={!selectedProperty || loading}
                            required
                        />
                    </div>
                )}

                {/* Tenant Details Section */}
                <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-5 space-y-5 border border-slate-200 dark:border-slate-700">
                    <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide flex items-center gap-2">
                        <span>📋</span>
                        Tenant Information
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <Input
                            label="Full Legal Name"
                            icon="👤"
                            placeholder="e.g. John Doe"
                            value={tenantForm.tenant_name}
                            onChange={e => setTenantForm({ ...tenantForm, tenant_name: e.target.value })}
                            required
                            disabled={loading}
                        />
                        <Input
                            label="M-Pesa Payment Number"
                            icon="📱"
                            placeholder="07XXXXXXXX"
                            value={tenantForm.payment_no1}
                            onChange={handlePhoneChange}
                            error={phoneError}
                            required
                            disabled={loading}
                        />
                        <Input
                            label="Backup Number (Optional)"
                            icon="📞"
                            placeholder="07XXXXXXXX"
                            value={tenantForm.payment_no2}
                            onChange={e => setTenantForm({ ...tenantForm, payment_no2: e.target.value })}
                            disabled={loading}
                        />
                        <Input
                            label="Monthly Rent (KES)"
                            icon="💰"
                            type="number"
                            value={tenantForm.rent}
                            onChange={e => setTenantForm({ ...tenantForm, rent: Number(e.target.value) })}
                            required
                            disabled={mode === 'edit' || loading}
                        />
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-700">
                    <Button
                        type="button"
                        variant="ghost"
                        size="lg"
                        onClick={onCancel}
                        disabled={loading}
                    >
                        Cancel
                    </Button>
                    <Button
                        type="submit"
                        variant="emerald"
                        size="lg"
                        className="min-w-[180px]"
                        isLoading={loading}
                        disabled={!!phoneError || (mode === 'create' && !selectedUnit)}
                    >
                        {mode === 'create' ? 'Register Tenant' : 'Save Changes'}
                    </Button>
                </div>
            </form>
        </Card>
    );
}
