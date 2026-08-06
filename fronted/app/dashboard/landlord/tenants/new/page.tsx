'use client';

import { useRouter } from 'next/navigation';
import TenantForm from '@/components/forms/tenant/TenantForm';
import { Card } from '@/components/ui/Card';

export default function NewTenantPage() {
    const router = useRouter();

    return (
        <div className="max-w-4xl mx-auto py-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <TenantForm
                mode="create"
                onSuccess={(id) => {
                    router.push('/dashboard/landlord/tenants');
                }}
                onCancel={() => {
                    router.push('/dashboard/landlord/tenants');
                }}
            />
        </div>
    );
}
