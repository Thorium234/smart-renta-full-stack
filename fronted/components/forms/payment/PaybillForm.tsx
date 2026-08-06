'use client';

import { useState, FormEvent } from 'react';
import { toast } from 'sonner';
import { postPaybill as attachPaybill, getErrorMessage } from '@/lib/api';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import FormBanner from '@/components/forms/FormBanner';

interface PaybillFormProps {
    propertyId: number;
    propertyName: string;
    onSuccess: () => void;
    onCancel: () => void;
}

export default function PaybillForm({ propertyId, propertyName, onSuccess, onCancel }: PaybillFormProps) {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [form, setForm] = useState({
        paybill_number: '',
        account_reference: ''
    });

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            await attachPaybill({
                paybill: form.paybill_number,
                account_number: form.account_reference
            });

            toast.success('Paybill Configured', {
                description: `M-Pesa Paybill ${form.paybill_number} is now linked to ${propertyName}. Automated payment tracking is active.`
            });
            onSuccess();
        } catch (err) {
            const message = getErrorMessage(err);
            setError(message);
            console.error('Paybill configuration failed:', err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Card
            title="Configure M-Pesa Paybill"
            subtitle={`Link Paybill number to ${propertyName}`}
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
                                Once configured, all M-Pesa payments to this Paybill will be automatically
                                tracked and matched to tenants in real-time.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="space-y-5">
                    <Input
                        label="Paybill Number"
                        icon="🔢"
                        placeholder="e.g., 123456"
                        value={form.paybill_number}
                        onChange={e => setForm({ ...form, paybill_number: e.target.value })}
                        required
                        disabled={loading}
                    />
                    <Input
                        label="Account Reference (Optional)"
                        icon="📝"
                        placeholder="e.g., Property code or identifier"
                        value={form.account_reference}
                        onChange={e => setForm({ ...form, account_reference: e.target.value })}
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
                        Configure Paybill
                    </Button>
                </div>
            </form>
        </Card>
    );
}
