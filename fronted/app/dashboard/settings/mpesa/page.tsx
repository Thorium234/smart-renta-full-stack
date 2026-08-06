'use client';

import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { postPaybill, postTill, getErrorMessage, getProfile, updateProfile } from '@/lib/api';

export default function MpesaConfigPage() {
    const [paybill, setPaybill] = useState('');
    const [accountNumber, setAccountNumber] = useState('');
    const [tillNumber, setTillNumber] = useState('');
    const [landlordPhone, setLandlordPhone] = useState('');
    const [loadingPaybill, setLoadingPaybill] = useState(false);
    const [loadingTill, setLoadingTill] = useState(false);
    const [loadingPhone, setLoadingPhone] = useState(false);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const { data: profile } = await getProfile();
                setLandlordPhone(profile.phone || '');
            } catch (err) {
                console.error("Failed to fetch profile", err);
            }
        };
        fetchProfile();
    }, []);

    const handlePhoneSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoadingPhone(true);
        try {
            await updateProfile({ phone: landlordPhone });
            toast.success('Profile Updated', {
                description: 'Landlord phone number has been updated successfully.'
            });
        } catch (err) {
            toast.error('Update Failed', {
                description: getErrorMessage(err)
            });
        } finally {
            setLoadingPhone(false);
        }
    };

    const handlePaybillSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoadingPaybill(true);
        try {
            await postPaybill({ paybill, account_number: accountNumber });
            toast.success('Paybill Configured', {
                description: 'Your M-Pesa Paybill has been linked successfully.'
            });
        } catch (err) {
            toast.error('Failed to configure Paybill', {
                description: getErrorMessage(err)
            });
        } finally {
            setLoadingPaybill(false);
        }
    };

    const handleTillSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoadingTill(true);
        try {
            await postTill({ till_number: tillNumber });
            toast.success('Till Configured', {
                description: 'Your M-Pesa Till number has been linked successfully.'
            });
        } catch (err) {
            toast.error('Failed to configure Till', {
                description: getErrorMessage(err)
            });
        } finally {
            setLoadingTill(false);
        }
    };

    return (
        <div className="p-8 max-w-4xl mx-auto space-y-8">
            <div className="mb-8 flex items-start justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">M-Pesa Configuration</h1>
                    <p className="text-slate-500">Configure automated payment collection for your properties</p>
                </div>
                <button
                    onClick={() => window.history.back()}
                    className="p-2 rounded-lg hover:bg-slate-100 transition-colors group"
                    aria-label="Close settings"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6 text-slate-400 group-hover:text-slate-600 transition-colors"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>

            <Card
                title="Landlord Configuration"
                subtitle="Your contact information for M-Pesa operations"
                icon="👤"
            >
                <form onSubmit={handlePhoneSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end pt-4">
                    <Input
                        label="Your Phone Number"
                        placeholder="e.g. 0712345678"
                        value={landlordPhone}
                        onChange={(e) => setLandlordPhone(e.target.value)}
                        required
                        disabled={loadingPhone}
                        icon="📱"
                    />
                    <Button
                        type="submit"
                        variant="primary"
                        isLoading={loadingPhone}
                        leftIcon="💾"
                    >
                        Save Number
                    </Button>
                </form>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Card
                    title="Paybill Integration"
                    subtitle="Link M-Pesa Paybill"
                    icon="🏦"
                >
                    <form onSubmit={handlePaybillSubmit} className="space-y-4 pt-4">
                        <Input
                            label="Paybill Number"
                            placeholder="e.g. 400222"
                            value={paybill}
                            onChange={(e) => setPaybill(e.target.value)}
                            required
                            disabled={loadingPaybill}
                        />
                        <Input
                            label="Account Number / Prefix"
                            placeholder="e.g. SMART"
                            value={accountNumber}
                            onChange={(e) => setAccountNumber(e.target.value)}
                            required
                            disabled={loadingPaybill}
                        />
                        <Button
                            type="submit"
                            variant="primary"
                            className="w-full"
                            isLoading={loadingPaybill}
                        >
                            Save Paybill
                        </Button>
                    </form>
                </Card>

                <Card
                    title="Till Integration"
                    subtitle="Link M-Pesa Till"
                    icon="🏪"
                >
                    <form onSubmit={handleTillSubmit} className="space-y-4 pt-4">
                        <Input
                            label="Till Number"
                            placeholder="e.g. 555666"
                            value={tillNumber}
                            onChange={(e) => setTillNumber(e.target.value)}
                            required
                            disabled={loadingTill}
                        />
                        <div className="h-[74px]"></div> {/* Spacer to maintain alignment */}
                        <Button
                            type="submit"
                            variant="primary"
                            className="w-full"
                            isLoading={loadingTill}
                        >
                            Save Till Number
                        </Button>
                    </form>
                </Card>
            </div>

            <Card
                title="How It Works"
                subtitle="Automated payment processing"
                icon="📋"
            >
                <div className="space-y-4">
                    <ol className="list-decimal list-inside space-y-2 text-sm text-slate-700">
                        <li>Configure your Paybill or Till number</li>
                        <li>Tenants pay rent via M-Pesa to your configured number</li>
                        <li>M-Pesa sends payment confirmation to the system</li>
                        <li>System automatically matches payment to tenant account</li>
                        <li>Payment is recorded and tenant balance is updated</li>
                    </ol>
                    <div className="bg-green-50 border-2 border-green-200 rounded-xl p-4 mt-4">
                        <div className="flex items-start gap-3">
                            <span className="text-xl">✅</span>
                            <div>
                                <h4 className="font-bold text-green-800 text-sm mb-1">No Manual Entry Required</h4>
                                <p className="text-green-700 text-xs">
                                    All payments are tracked automatically in real-time.
                                    You don't need to manually record any transactions.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </Card>
        </div>
    );
}
