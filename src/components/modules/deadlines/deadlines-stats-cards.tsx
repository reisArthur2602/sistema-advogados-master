import { cn } from '@/lib/utils';
import { CalendarClock, CalendarCheck, CalendarX, AlertTriangle } from 'lucide-react';

type StatCard = {
    label: string;
    value: number;
    icon: React.ElementType;
    iconClassName?: string;
};

type Props = {
    total: number;
    pendentes: number;
    vencendoHoje: number;
    perdidos: number;
};

export function DeadlinesStatsCards({ total, pendentes, vencendoHoje, perdidos }: Props) {
    const cards: StatCard[] = [
        {
            label: 'Total de prazos',
            value: total,
            icon: CalendarClock,
        },
        {
            label: 'Pendentes',
            value: pendentes,
            icon: CalendarCheck,
            iconClassName: 'text-amber-600',
        },
        {
            label: 'Vencem hoje',
            value: vencendoHoje,
            icon: AlertTriangle,
            iconClassName: 'text-destructive',
        },
        {
            label: 'Perdidos',
            value: perdidos,
            icon: CalendarX,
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
