import { TrendingUp, TrendingDown, Wallet, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

export type FinancialSummary = {
    receitaMes: number;
    honorariosPendentes: number;
    despesasMes: number;
    inadimplentes: number;
};

type Props = {
    data: FinancialSummary;
};

function formatCurrency(value: number) {
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

export function DashboardFinancialSummary({ data }: Props) {
    const rows = [
        {
            label: 'Honorários recebidos',
            value: data.receitaMes,
            icon: TrendingUp,
            iconClass: 'text-green-600',
            valueClass: 'text-green-700',
        },
        {
            label: 'Honorários pendentes',
            value: data.honorariosPendentes,
            icon: Wallet,
            iconClass: 'text-amber-600',
            valueClass: 'text-amber-700',
        },
        {
            label: 'Despesas do mês',
            value: data.despesasMes,
            icon: TrendingDown,
            iconClass: 'text-muted-foreground',
            valueClass: 'text-foreground',
        },
        {
            label: 'Em inadimplência',
            value: data.inadimplentes,
            icon: AlertCircle,
            iconClass: 'text-destructive',
            valueClass: 'text-destructive',
        },
    ];

    return (
        <div className="flex flex-col rounded-xl border border-border bg-card">
            {/* Header */}
            <div className="flex items-center gap-2 border-b border-border px-4 py-3">
                <Wallet className="size-4 text-muted-foreground" />
                <span className="text-sm font-semibold text-foreground">
                    Resumo financeiro
                </span>
                <span className="ml-auto text-xs text-muted-foreground">Este mês</span>
            </div>

            {/* Rows */}
            <ul className="divide-y divide-border">
                {rows.map((row) => (
                    <li key={row.label} className="flex items-center gap-3 px-4 py-3">
                        <span
                            className={cn(
                                'flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted',
                            )}
                        >
                            <row.icon className={cn('size-4', row.iconClass)} />
                        </span>
                        <span className="flex-1 text-sm text-muted-foreground">
                            {row.label}
                        </span>
                        <span className={cn('text-sm font-semibold', row.valueClass)}>
                            {formatCurrency(row.value)}
                        </span>
                    </li>
                ))}
            </ul>
        </div>
    );
}
