'use client';

import { useState, FormEvent } from 'react';
import { toast } from 'sonner';
import { postTill as attachTill, getErrorMessage } from '@/lib/api';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import FormBanner from '@/components/forms/FormBanner';

interface TillFormProps {
    propertyId: number;
    propertyName: string;
    onSuccess: () => void;
    onCancel: () => void;
}

export default function TillForm({ propertyId, propertyName, onSuccess, onCancel }: TillFormProps) {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [form, setForm] = useState({
        till_number: ''
    });

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            await attachTill({
                till_number: form.till_number
            });

            toast.success('Till Configured', {
                description: `M-Pesa Till ${form.till_number} is now linked to ${propertyName}. Automated payment tracking is active.`
            });
            onSuccess();
        } catch (err) {
            const message = getErrorMessage(err);
            setError(message);
            console.error('Till configuration failed:', err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Card
            title="Configure M-Pesa Till"
            subtitle={`Link Till number to ${propertyName}`}
            icon="📱"
        >
            <form onSubmit={handleSubmit} className="space-y-6">
                {error && (
                    <FormBanner
                        variant="error"
                        title="Configuration Failed"
                        message={error}
                        onDismiss={() => setError(null)}
                    />
                )}

                <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4">
                    <div className="flex items-start gap-3">
                        <span className="text-xl">ℹ️</span>
                        <div>
                            <h4 className="font-bold text-blue-800 text-sm mb-1">Automated Payment Tracking</h4>
                            <p className="text-blue-700 text-xs leading-relaxed">
                                Once configured, all M-Pesa payments to this Till will be automatically
                                tracked and matched to tenants in real-time.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="space-y-5">
                    <Input
                        label="Till Number"
                        icon="🔢"
                        placeholder="e.g., 123456"
                        value={form.till_number}
                        onChange={e => setForm({ ...form, till_number: e.target.value })}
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
                        Configure Till
                    </Button>
                </div>
            </form>
        </Card>
    );
}
