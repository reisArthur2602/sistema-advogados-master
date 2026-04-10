import { Suspense } from 'react';
import { CalendarClock, ClipboardList, FolderOpen } from 'lucide-react';

import { DashboardKpiCards } from '@/components/modules/dashboard/dashboard-kpi-cards';
import { DashboardUpcomingDeadlines } from '@/components/modules/dashboard/dashboard-upcoming-deadlines';
import { DashboardRecentProcesses } from '@/components/modules/dashboard/dashboard-recent-processes';
import { DashboardPendingTasks } from '@/components/modules/dashboard/dashboard-pending-tasks';
import { DashboardFinancialSummary } from '@/components/modules/dashboard/dashboard-financial-summary';
import { DashboardKpiCardsSkeleton } from '@/components/modules/dashboard/dashboard-kpi-cards-skeleton';
import { DashboardListSkeleton } from '@/components/modules/dashboard/dashboard-list-skeleton';
import { DashboardFinancialSkeleton } from '@/components/modules/dashboard/dashboard-financial-skeleton';

export default function DashboardPage() {
    return (
        <div className="flex flex-col gap-6">
            {/* Page title */}
            <div>
                <h1 className="text-xl font-semibold text-foreground">Dashboard</h1>
                <p className="text-sm text-muted-foreground">
                    Visão geral do escritório
                </p>
            </div>

            {/* KPI row */}
            <Suspense fallback={<DashboardKpiCardsSkeleton />}>
                <DashboardKpiCards />
            </Suspense>

            {/* Main grid: 2 columns on large screens */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <Suspense
                    fallback={
                        <DashboardListSkeleton
                            title="Prazos próximos"
                            icon={CalendarClock}
                        />
                    }
                >
                    <DashboardUpcomingDeadlines />
                </Suspense>

                <Suspense
                    fallback={
                        <DashboardListSkeleton
                            title="Tarefas pendentes"
                            icon={ClipboardList}
                        />
                    }
                >
                    <DashboardPendingTasks />
                </Suspense>
            </div>

            {/* Bottom grid: processes + financial */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_360px]">
                <Suspense
                    fallback={
                        <DashboardListSkeleton
                            title="Processos recentes"
                            icon={FolderOpen}
                            rows={5}
                        />
                    }
                >
                    <DashboardRecentProcesses />
                </Suspense>

                <Suspense fallback={<DashboardFinancialSkeleton />}>
                    <DashboardFinancialSummary />
                </Suspense>
            </div>
        </div>
    );
}
