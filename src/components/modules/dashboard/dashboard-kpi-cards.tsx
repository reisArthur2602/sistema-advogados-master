import { cn } from '@/lib/utils';
import { FolderOpen, CalendarClock, TrendingUp, ClipboardList } from 'lucide-react';

type KpiCard = {
    label: string;
    value: string | number;
    description: string;
    icon: React.ElementType;
    iconClassName?: string;
    trend?: { value: string; positive: boolean };
};

type Props = {
    processosAtivos: number;
    prazosVencendo: number;
    receitaMes: number;
    tarefasPendentes: number;
};

function formatCurrency(value: number) {
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

export function DashboardKpiCards({
    processosAtivos,
    prazosVencendo,
    receitaMes,
    tarefasPendentes,
}: Props) {
    const cards: KpiCard[] = [
        {
            label: 'Processos ativos',
            value: processosAtivos,
            description: 'processos em andamento',
            icon: FolderOpen,
        },
        {
            label: 'Prazos vencendo',
            value: prazosVencendo,
            description: 'nos próximos 7 dias',
            icon: CalendarClock,
            iconClassName: prazosVencendo > 0 ? 'text-amber-600' : undefined,
        },
        {
            label: 'Receita do mês',
            value: formatCurrency(receitaMes),
            description: 'honorários recebidos',
            icon: TrendingUp,
            iconClassName: 'text-green-600',
        },
        {
            label: 'Tarefas pendentes',
            value: tarefasPendentes,
            description: 'aguardando conclusão',
            icon: ClipboardList,
            iconClassName: tarefasPendentes > 0 ? 'text-primary' : undefined,
        },
    ];

    return (
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {cards.map((card) => (
                <div
                    key={card.label}
                    className="rounded-xl border border-border bg-card p-4"
                >
                    <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-muted-foreground">
                            {card.label}
                        </span>
                        <card.icon
                            className={cn('size-4 text-muted-foreground', card.iconClassName)}
                        />
                    </div>
                    <p className="mt-2 text-2xl font-semibold text-foreground">
                        {card.value}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{card.description}</p>
                </div>
            ))}
        </div>
    );
}
