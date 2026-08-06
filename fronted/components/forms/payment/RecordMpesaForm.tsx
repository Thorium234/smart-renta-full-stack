'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { postConfirmationMessage, getErrorMessage } from '@/lib/api';
import { Button } from '@/components/ui/Button';
import { Textarea } from '@/components/ui/Textarea';
import { Card } from '@/components/ui/Card';
import { Modal } from '@/components/ui/Modal';

export const RecordMpesaForm = () => {
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [isConfirmed, setIsConfirmed] = useState(false);
    const [extracted, setExtracted] = useState({
        code: '',
        amount: '',
        sender: '',
        phone: ''
    });

    const parseMpesa = (msg: string) => {

        const codeMatch = msg.match(/^([A-Z0-9]{10})/);
        const amountMatch = msg.match(/(?:received|sent to)\s+(?:Ksh|KSH|KES)\s*([\d,]+\.?\d*)/i);
        const phoneMatch = msg.match(/(0\d{9}|254\d{9})/);

        const senderMatch = msg.match(/from\s+(.*?)\s+(?:0\d{9}|254\d{9}|on\s+\d{2})/i);

        return {
            code: codeMatch ? codeMatch[1] : 'Not Found',
            amount: amountMatch ? amountMatch[1] : 'Not Found',
            sender: senderMatch ? senderMatch[1].trim() : 'Not Found',
            phone: phoneMatch ? phoneMatch[1] : 'Not Found'
        };
    };

    const handlePreSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!message.trim()) {
            toast.error('Input required', { description: 'Please paste the M-Pesa confirmation message.' });
            return;
        }

        const data = parseMpesa(message.trim());
        setExtracted(data);
        setShowModal(true);
    };

    const handleFinalSubmit = async () => {
        if (!isConfirmed) return;

        setLoading(true);
        setShowModal(false);
        try {
            const { data } = await postConfirmationMessage({ message: message.trim() });

            toast.success('Payment Recorded', {
                description: `Successfully matched KES ${data.amount} from ${data.sender} to a tenant.`
            });
            setMessage('');
            setIsConfirmed(false);
        } catch (error) {
            const msg = getErrorMessage(error);
            toast.error('Action Failed', { description: msg });
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Card
                title="M-Pesa SMS Confirmation"
                subtitle="Paste the confirmation SMS to auto-match payment"
                icon="💬"
            >
                <form onSubmit={handlePreSubmit} className="space-y-6">
                    <Textarea
                        label="M-Pesa Message"
                        placeholder="Example: OC45TY67 Confirmed. Ksh1,000.00 sent to..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        required
                    />
                    <div className="flex justify-end">
                        <Button
                            type="submit"
                            isLoading={loading}
                            variant="primary"
                            leftIcon="🔗"
                        >
                            Process Payment
                        </Button>
                    </div>
                </form>
            </Card>

            <Modal
                isOpen={showModal}
                onClose={() => setShowModal(false)}
                title="Confirm Payment Details"
            >
                <div className="space-y-6">
                    <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 border border-slate-100 dark:border-slate-800 space-y-3">
                        <div className="flex justify-between text-xs py-1 border-b border-slate-200/50 dark:border-slate-700/50">
                            <span className="text-slate-500 font-medium">Transaction Code:</span>
                            <span className="font-bold text-slate-800 dark:text-slate-200">{extracted.code}</span>
                        </div>
                        <div className="flex justify-between text-xs py-1 border-b border-slate-200/50 dark:border-slate-700/50">
                            <span className="text-slate-500 font-medium">Amount:</span>
                            <span className="font-bold text-emerald-600">KES {extracted.amount}</span>
                        </div>
                        <div className="flex justify-between text-xs py-1 border-b border-slate-200/50 dark:border-slate-700/50">
                            <span className="text-slate-500 font-medium">Sender:</span>
                            <span className="font-bold text-slate-800 dark:text-slate-200 capitalize">{extracted.sender}</span>
                        </div>
                        <div className="flex justify-between text-xs py-1">
                            <span className="text-slate-500 font-medium">Phone:</span>
                            <span className="font-bold text-slate-800 dark:text-slate-200">{extracted.phone}</span>
                        </div>
                    </div>

                    <p className="text-slate-600 dark:text-slate-400 text-[13px] leading-relaxed italic">
                        The information above was extracted from the message. Please verify it before clicking complete.
                    </p>

                    <label className="flex items-start gap-3 p-4 rounded-xl border-2 border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 cursor-pointer hover:border-brand/30 transition-all group">
                        <input
                            type="checkbox"
                            checked={isConfirmed}
                            onChange={(e) => setIsConfirmed(e.target.checked)}
                            className="mt-1 w-4 h-4 rounded border-slate-300 text-brand focus:ring-brand"
                        />
                        <span className="text-sm font-medium text-slate-700 dark:text-slate-200 group-hover:text-brand transition-colors">
                            I confirm this payment is accurate
                        </span>
                    </label>

                    <div className="flex gap-3">
                        <Button
                            variant="outline"
                            className="flex-1"
                            onClick={() => setShowModal(false)}
                        >
                            Cancel
                        </Button>
                        <Button
                            variant="primary"
                            className="flex-1"
                            onClick={handleFinalSubmit}
                            disabled={!isConfirmed}
                            isLoading={loading}
                        >
                            Complete
                        </Button>
                    </div>
                </div>
            </Modal>
        </>
    );
};
