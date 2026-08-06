'use client';

import { useState, useEffect, FormEvent } from 'react';
import { toast } from 'sonner';
import { postUnit as createUnit, getErrorMessage } from '@/lib/api';
import { CreateUnitRequest } from '@/types/api.types';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';
import FormBanner from '@/components/forms/FormBanner';

interface UnitFormProps {
    mode: 'create' | 'edit';
    propertyId: number;
    initialData?: any;
    onSuccess: (id?: number) => void;
    onCancel: () => void;
}

export default function UnitForm({ mode, propertyId, initialData, onSuccess, onCancel }: UnitFormProps) {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [form, setForm] = useState<CreateUnitRequest>({
        unit_name: '',
        unit_type: 'residential',
        unit_price: 0
    });

    useEffect(() => {
        if (mode === 'edit' && initialData) {
            setForm({
                unit_name: initialData.unit_name || '',
                unit_type: initialData.unit_type || 'residential',
                unit_price: initialData.unit_price || 0
            });
        }
    }, [mode, initialData]);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            if (mode === 'create') {
                const { data: unit } = await createUnit(propertyId, form);
                toast.success('Unit Created', {
                    description: `"${form.unit_name}" is now available for tenant assignment.`
                });
                onSuccess(unit.id);
            } else {
                // Update not supported by backend
                throw new Error('Unit updates are not currently supported by the system.');
            }
        } catch (err) {
            const message = getErrorMessage(err);
            setError(message);
            console.error('Unit save failed:', err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="bg-slate-50 dark:bg-slate-900/50 p-5 rounded-xl border border-slate-200 dark:border-slate-700">
            <h4 className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide mb-5">
                {mode === 'create' ? 'Add Unit' : `Edit ${initialData?.unit_name}`}
            </h4>

            {error && (
                <FormBanner
                    variant="error"
                    title="Failed to save unit"
                    message={error}
                    onDismiss={() => setError(null)}
                    className="mb-5"
                />
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-5">
                <Input
                    label="Unit Name"
                    icon="🏷️"
                    placeholder="e.g. A101"
                    value={form.unit_name}
                    onChange={e => setForm({ ...form, unit_name: e.target.value })}
                    required
                    disabled={loading}
                />
                <Select
                    label="Unit Type"
                    icon="🏢"
                    options={[
                        { value: 'residential', label: 'Residential' },
                        { value: 'commercial', label: 'Commercial' }
                    ]}
                    value={form.unit_type}
                    onChange={e => setForm({ ...form, unit_type: e.target.value })}
                    disabled={loading}
                />
                <Input
                    label="Rent (KES)"
                    icon="💰"
                    type="number"
                    placeholder="0"
                    value={form.unit_price}
                    onChange={e => setForm({ ...form, unit_price: Number(e.target.value) })}
                    required
                    disabled={loading}
                />
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-700">
                <Button
                    type="button"
                    variant="ghost"
                    size="md"
                    onClick={onCancel}
                    disabled={loading}
                >
                    Cancel
                </Button>
                <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    className="min-w-[140px]"
                    isLoading={loading}
                >
                    {mode === 'create' ? 'Add Unit' : 'Save Changes'}
                </Button>
            </div>
        </form>
    );
}
