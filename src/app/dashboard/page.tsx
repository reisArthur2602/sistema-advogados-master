import { DashboardKpiCards } from '@/components/modules/dashboard/dashboard-kpi-cards';
import { DashboardUpcomingDeadlines, type UpcomingDeadline } from '@/components/modules/dashboard/dashboard-upcoming-deadlines';
import { DashboardRecentProcesses, type RecentProcess } from '@/components/modules/dashboard/dashboard-recent-processes';
import { DashboardPendingTasks, type PendingTask } from '@/components/modules/dashboard/dashboard-pending-tasks';
import { DashboardFinancialSummary, type FinancialSummary } from '@/components/modules/dashboard/dashboard-financial-summary';

// ---------------------------------------------------------------------------
// Mock data — substituir por queries Prisma filtradas pelo usuário logado
// ---------------------------------------------------------------------------

const today = new Date();
const d = (offset: number) => {
    const dt = new Date(today);
    dt.setDate(dt.getDate() + offset);
    return dt.toISOString();
};

const MOCK_UPCOMING_DEADLINES: UpcomingDeadline[] = [
    {
        id: 'd1',
        title: 'Prazo para contestação',
        type: 'Fatal',
        dueDate: d(1),
        processTitle: 'Silva vs. Construtora ABC',
        processCode: 'JG-2024-001',
    },
    {
        id: 'd2',
        title: 'Protocolo de recurso de apelação',
        type: 'Fatal',
        dueDate: d(3),
        processTitle: 'Empresa XYZ vs. União Federal',
        processCode: 'JG-2024-002',
    },
    {
        id: 'd3',
        title: 'Audiência de conciliação',
        type: 'NaoFatal',
        dueDate: d(0),
        processTitle: 'Costa vs. Banco Nacional',
        processCode: 'JG-2024-003',
    },
    {
        id: 'd4',
        title: 'Pagamento de custas processuais',
        type: 'NaoFatal',
        dueDate: d(7),
        processTitle: 'Empresa XYZ vs. União Federal',
        processCode: 'JG-2024-002',
    },
    {
        id: 'd5',
        title: 'Impugnação ao cumprimento de sentença',
        type: 'Fatal',
        dueDate: d(5),
        processTitle: 'Monteiro vs. Seguros Bravura',
        processCode: 'JG-2024-004',
    },
];

const MOCK_RECENT_PROCESSES: RecentProcess[] = [
    {
        id: 'p1',
        internalCode: 'JG-2024-001',
        title: 'Silva vs. Construtora ABC',
        clientName: 'João Silva',
        status: 'Ativo',
        court: 'TJSP',
        updatedAt: d(-1),
    },
    {
        id: 'p2',
        internalCode: 'JG-2024-002',
        title: 'Empresa XYZ vs. União Federal',
        clientName: 'Empresa XYZ Ltda',
        status: 'Ativo',
        court: 'TRF3',
        updatedAt: d(-2),
    },
    {
        id: 'p3',
        internalCode: 'JG-2024-003',
        title: 'Costa vs. Banco Nacional',
        clientName: 'Maria Costa',
        status: 'Ativo',
        court: 'TJRJ',
        updatedAt: d(-3),
    },
    {
        id: 'p4',
        internalCode: 'JG-2024-004',
        title: 'Monteiro vs. Seguros Bravura',
        clientName: 'Carlos Monteiro',
        status: 'Suspenso',
        court: 'TJMG',
        updatedAt: d(-5),
    },
    {
        id: 'p5',
        internalCode: 'JG-2023-087',
        title: 'Faria & Cia vs. Prefeitura',
        clientName: 'Faria & Cia LTDA',
        status: 'Encerrado',
        court: 'TJSP',
        updatedAt: d(-14),
    },
];

const MOCK_PENDING_TASKS: PendingTask[] = [
    {
        id: 't1',
        title: 'Revisar petição inicial — processo Silva',
        priority: 'Urgente',
        dueDate: d(1),
        processTitle: 'Silva vs. Construtora ABC',
    },
    {
        id: 't2',
        title: 'Juntar procuração atualizada',
        priority: 'Alta',
        dueDate: d(2),
        processTitle: 'Costa vs. Banco Nacional',
    },
    {
        id: 't3',
        title: 'Elaborar contrarrazões de apelação',
        priority: 'Alta',
        dueDate: d(4),
        processTitle: 'Empresa XYZ vs. União Federal',
    },
    {
        id: 't4',
        title: 'Agendar reunião com cliente',
        priority: 'Media',
        dueDate: d(6),
        assigneeName: 'Dr. Ramos',
    },
    {
        id: 't5',
        title: 'Atualizar cadastro do cliente Monteiro',
        priority: 'Baixa',
        processTitle: 'Monteiro vs. Seguros Bravura',
    },
];

const MOCK_FINANCIAL: FinancialSummary = {
    receitaMes: 28500,
    honorariosPendentes: 14200,
    despesasMes: 3800,
    inadimplentes: 6000,
};

// ---------------------------------------------------------------------------
// KPI computations
// ---------------------------------------------------------------------------

const processosAtivos = MOCK_RECENT_PROCESSES.filter((p) => p.status === 'Ativo').length;
const prazosVencendo = MOCK_UPCOMING_DEADLINES.filter((d) => {
    const diff = new Date(d.dueDate).getTime() - Date.now();
    return diff >= 0 && diff <= 7 * 24 * 60 * 60 * 1000;
}).length;
const tarefasPendentes = MOCK_PENDING_TASKS.length;

// ---------------------------------------------------------------------------

export default function DashboardPage() {
    return (
        <div className="flex flex-col gap-6 ">
            {/* Page title */}
            <div>
                <h1 className="text-xl font-semibold text-foreground">Dashboard</h1>
                <p className="text-sm text-muted-foreground">
                    Visão geral do escritório
                </p>
            </div>

            {/* KPI row */}
            <DashboardKpiCards
                processosAtivos={processosAtivos}
                prazosVencendo={prazosVencendo}
                receitaMes={MOCK_FINANCIAL.receitaMes}
                tarefasPendentes={tarefasPendentes}
            />

            {/* Main grid: 2 columns on large screens */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <DashboardUpcomingDeadlines deadlines={MOCK_UPCOMING_DEADLINES} />
                <DashboardPendingTasks tasks={MOCK_PENDING_TASKS} />
            </div>

            {/* Bottom grid: processes + financial */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_360px]">
                <DashboardRecentProcesses processes={MOCK_RECENT_PROCESSES} />
                <DashboardFinancialSummary data={MOCK_FINANCIAL} />
            </div>
        </div>
    );
}
