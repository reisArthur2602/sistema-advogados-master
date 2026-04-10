import { Wallet } from 'lucide-react';

export function DashboardFinancialSkeleton() {
    return (
        <div className="flex flex-col rounded-xl border border-border bg-card">
            {/* Header */}
            <div className="flex items-center gap-2 border-b border-border px-4 py-3">
                <Wallet className="size-4 text-muted-foreground" />
                <span className="text-sm font-semibold text-foreground">Resumo financeiro</span>
                <span className="ml-auto text-xs text-muted-foreground">Este mês</span>
            </div>

            {/* Rows */}
            <ul className="divide-y divide-border">
                {Array.from({ length: 4 }).map((_, i) => (
                    <li key={i} className="flex items-center gap-3 px-4 py-3">
                        <div className="size-8 shrink-0 animate-pulse rounded-lg bg-muted" />
                        <div className="h-3.5 flex-1 animate-pulse rounded bg-muted" />
                        <div className="h-3.5 w-20 animate-pulse rounded bg-muted" />
                    </li>
                ))}
            </ul>
        </div>
    );
}
