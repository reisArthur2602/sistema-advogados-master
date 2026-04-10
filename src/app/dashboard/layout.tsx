import { DashboardSidebar } from '@/components/layouts/dashboard/sidebar';
import { DashboardTopbar } from '@/components/layouts/dashboard/topbar';
import { requireSession } from '@/helpers/require-auth';
import { type ReactNode } from 'react';

const DashboardLayout = async ({ children }: { children: ReactNode }) => {
    await requireSession();

    return (
        <div className="flex h-screen overflow-hidden">
            <DashboardSidebar />

            <div className="flex flex-1 flex-col overflow-hidden">
                <DashboardTopbar />

                <main className="flex-1 overflow-y-auto bg-muted/40 p-6">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
