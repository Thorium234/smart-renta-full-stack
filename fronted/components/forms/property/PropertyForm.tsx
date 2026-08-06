'use client';

import { useState, useEffect, FormEvent } from 'react';
import { toast } from 'sonner';
import { postProperty as createProperty, updateProperty, getErrorMessage } from '@/lib/api';
import { CreatePropertyRequest, UpdatePropertyRequest } from '@/types/api.types';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import FormBanner from '@/components/forms/FormBanner';

interface PropertyFormProps {
    mode: 'create' | 'edit';
    initialData?: any;
    onSuccess: (id?: number) => void;
    onCancel: () => void;
}

export default function PropertyForm({ mode, initialData, onSuccess, onCancel }: PropertyFormProps) {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [form, setForm] = useState<CreatePropertyRequest>({
        title: '',
        description: '',
        location: '',
        property_type: 'apartment',
        vacancy: true,
        total_rent: 0
    });

    useEffect(() => {
        if (mode === 'edit' && initialData) {
            setForm({
                title: initialData.title || '',
                description: initialData.description || '',
                location: initialData.location || '',
                property_type: initialData.property_type || 'apartment',
                vacancy: initialData.vacancy ?? true,
                total_rent: initialData.total_rent || 0
            });
        }
    }, [mode, initialData]);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            if (mode === 'create') {
                const { data: property } = await createProperty(form);
                toast.success('Property Created', {
                    description: `"${form.title}" is now active in your portfolio. You can now add units.`
                });
                onSuccess(property.id);
            } else {
                const updateData: UpdatePropertyRequest = form;
                await updateProperty(initialData.id, updateData);
                toast.success('Property Updated', {
                    description: `Changes to "${form.title}" have been saved successfully.`
                });
                onSuccess(initialData.id);
            }
        } catch (err) {
            const message = getErrorMessage(err);
            setError(message);
            console.error('Property save failed:', err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Card
            title={mode === 'create' ? "Add Property" : "Edit Property"}
            subtitle={mode === 'create' ? "Add a new building to your portfolio" : `Updating ${initialData?.title || 'Property'}`}
            icon="🏢"
        >
            <form onSubmit={handleSubmit} className="space-y-6">
                {error && (
                    <FormBanner
                        variant="error"
                        title="Failed to save property"
                        message={error}
                        onDismiss={() => setError(null)}
                    />
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <Input
                        label="Property Title"
                        icon="🏷️"
                        placeholder="e.g., Sunflower Apartments"
                        value={form.title}
                        onChange={e => setForm({ ...form, title: e.target.value })}
                        required
                        disabled={loading}
                    />
                    <Input
                        label="Location"
                        icon="📍"
                        placeholder="e.g., Nairobi, Kilimani"
                        value={form.location}
                        onChange={e => setForm({ ...form, location: e.target.value })}
                        required
                        disabled={loading}
                    />
                    <div className="col-span-1 md:col-span-2 space-y-1.5">
                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center gap-2">
                            <span className="text-[#1E3A8A]">📝</span> Brief Description
                        </label>
                        <textarea
                            placeholder="Tell us more about this property..."
                            value={form.description}
                            onChange={e => setForm({ ...form, description: e.target.value })}
                            className="w-full px-4 py-2.5 rounded-xl border-2 border-slate-200 dark:border-slate-800 focus:border-[#1E3A8A] focus:ring-4 focus:ring-[#1E3A8A]/10 outline-none transition-all min-h-[100px] bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 resize-none"
                            required
                            disabled={loading}
                        />
                    </div>
                    <Select
                        label="Property Type"
                        icon="🏢"
                        options={[
                            { value: 'apartment', label: 'Apartment Complex' },
                            { value: 'commercial', label: 'Commercial Space' },
                            { value: 'residential', label: 'Single Residential' }
                        ]}
                        value={form.property_type}
                        onChange={e => setForm({ ...form, property_type: e.target.value as any })}
                        disabled={loading}
                    />
                    <Input
                        label="Total Expected Rent"
                        icon="💰"
                        type="number"
                        placeholder="0"
                        value={form.total_rent}
                        onChange={e => setForm({ ...form, total_rent: Number(e.target.value) })}
                        required
                        disabled={loading}
                    />
                </div>

                <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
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
                        variant="primary"
                        size="lg"
                        className="min-w-[180px]"
                        isLoading={loading}
                    >
                        {mode === 'create' ? 'Add Property' : 'Save Changes'}
                    </Button>
                </div>
            </form>
        </Card>
    );
}
