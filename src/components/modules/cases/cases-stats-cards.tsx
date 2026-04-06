import { cn } from '@/lib/utils';
import { FolderOpen, FolderCheck, FolderX, Pause } from 'lucide-react';

type StatCard = {
    label: string;
    value: number;
    icon: React.ElementType;
    iconClassName?: string;
};

type Props = {
    total: number;
    ativos: number;
    suspensos: number;
    encerrados: number;
};

export function CasesStatsCards({ total, ativos, suspensos, encerrados }: Props) {
    const cards: StatCard[] = [
        {
            label: 'Total de processos',
            value: total,
            icon: FolderOpen,
        },
        {
            label: 'Ativos',
            value: ativos,
            icon: FolderCheck,
            iconClassName: 'text-green-600',
        },
        {
            label: 'Suspensos',
            value: suspensos,
            icon: Pause,
            iconClassName: 'text-amber-600',
        },
        {
            label: 'Encerrados',
            value: encerrados,
            icon: FolderX,
            iconClassName: 'text-destructive',
        },
    ];

    return (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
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
                </div>
            ))}
        </div>
    );
}
