'use client';

import { Card } from '@/components/ui/Card';
import { RecordMpesaForm } from '@/components/forms/payment/RecordMpesaForm';

export default function PaymentsPage() {
    return (
        <div className="max-w-4xl mx-auto py-10 space-y-10">
            <RecordMpesaForm />

            <Card
                title="Payment Tracking"
                subtitle="Automated M-Pesa Integration"
                icon="💰"
            >
                <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6">
                    <div className="flex items-start gap-3">
                        <span className="text-2xl">ℹ️</span>
                        <div>
                            <h3 className="font-bold text-blue-800 mb-2">Automated Payment Processing</h3>
                            <p className="text-blue-700 text-sm leading-relaxed mb-3">
                                This system uses <strong>automated M-Pesa integration</strong> to track rent payments in real-time.
                            </p>
                            <div className="bg-white rounded-lg p-4 border border-blue-200">
                                <h4 className="font-semibold text-blue-900 text-sm mb-2">How It Works:</h4>
                                <ul className="text-blue-700 text-sm space-y-1.5 list-disc list-inside">
                                    <li>Tenants pay rent via M-Pesa to your configured Paybill/Till number</li>
                                    <li>Payments are automatically recorded and matched to tenants</li>
                                    <li>No manual entry required</li>
                                    <li>Real-time payment confirmations</li>
                                </ul>
                            </div>
                            <p className="text-blue-700 text-sm mt-3">
                                <strong>Next Step:</strong> Configure your M-Pesa Paybill or Till number in the Properties section to start receiving automated payment tracking.
                            </p>
                        </div>
                    </div>
                </div>
            </Card>
        </div>
    );
}
