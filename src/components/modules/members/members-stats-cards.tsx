import { cn } from '@/lib/utils';
import { Users, ShieldCheck, GraduationCap, Briefcase } from 'lucide-react';

type StatCard = {
    label: string;
    value: number;
    icon: React.ElementType;
    className?: string;
};

type Props = {
    total: number;
    socios: number;
    advogados: number;
    estagiarios: number;
    administrativos: number;
};

export function MembersStatsCards({
    total,
    socios,
    advogados,
    estagiarios,
    administrativos,
}: Props) {
    const cards: StatCard[] = [
        {
            label: 'Total de membros',
            value: total,
            icon: Users,
        },
        {
            label: 'Sócios',
            value: socios,
            icon: ShieldCheck,
            className: 'text-primary',
        },
        {
            label: 'Advogados',
            value: advogados,
            icon: Briefcase,
            className: 'text-blue-600',
        },
        {
            label: 'Estagiários',
            value: estagiarios + administrativos,
            icon: GraduationCap,
            className: 'text-amber-600',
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
                            className={cn('size-4 text-muted-foreground', card.className)}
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
