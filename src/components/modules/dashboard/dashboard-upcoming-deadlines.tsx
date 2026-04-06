import { CalendarClock, AlertTriangle, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export type UpcomingDeadline = {
    id: string;
    title: string;
    type: 'Fatal' | 'NaoFatal';
    dueDate: string;
    processTitle: string;
    processCode: string;
};

type Props = {
    deadlines: UpcomingDeadline[];
};

function daysUntil(iso: string) {
    const diff = new Date(iso).getTime() - Date.now();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

function formatDate(iso: string) {
    return new Date(iso).toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
    });
}

export function DashboardUpcomingDeadlines({ deadlines }: Props) {
    return (
        <div className="flex flex-col rounded-xl border border-border bg-card">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
                <div className="flex items-center gap-2">
                    <CalendarClock className="size-4 text-muted-foreground" />
                    <span className="text-sm font-semibold text-foreground">
                        Prazos próximos
                    </span>
                </div>
                <Link
                    href="/dashboard/calendar"
                    className="flex items-center gap-1 text-xs text-primary hover:underline"
                >
                    Ver agenda
                    <ArrowRight className="size-3" />
                </Link>
            </div>

            {/* List */}
            {deadlines.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                    <CalendarClock className="mb-2 size-7 text-muted-foreground/40" />
                    <p className="text-sm text-muted-foreground">
                        Nenhum prazo nos próximos dias
                    </p>
                </div>
            ) : (
                <ul className="divide-y divide-border">
                    {deadlines.map((d) => {
                        const days = daysUntil(d.dueDate);
                        const isToday = days === 0;
                        const isPast = days < 0;
                        const isFatal = d.type === 'Fatal';

                        return (
                            <li key={d.id} className="flex items-center gap-3 px-4 py-3">
                                {/* Icon */}
                                <span
                                    className={cn(
                                        'flex size-8 shrink-0 items-center justify-center rounded-lg',
                                        isFatal
                                            ? 'bg-destructive/10'
                                            : 'bg-blue-500/10',
                                    )}
                                >
                                    {isFatal ? (
                                        <AlertTriangle
                                            className={cn(
                                                'size-4',
                                                isPast || isToday
                                                    ? 'text-destructive'
                                                    : 'text-destructive/70',
                                            )}
                                        />
                                    ) : (
                                        <CalendarClock className="size-4 text-blue-600" />
                                    )}
                                </span>

                                {/* Info */}
                                <div className="min-w-0 flex-1">
                                    <p className="truncate text-sm font-medium text-foreground">
                                        {d.title}
                                    </p>
                                    <p className="truncate text-xs text-muted-foreground">
                                        {d.processTitle}
                                        <span className="mx-1 font-mono">·</span>
                                        {d.processCode}
                                    </p>
                                </div>

                                {/* Date chip */}
                                <div className="shrink-0 text-right">
                                    <span
                                        className={cn(
                                            'text-xs font-semibold',
                                            isPast
                                                ? 'text-destructive'
                                                : isToday
                                                    ? 'text-amber-600'
                                                    : days <= 3
                                                        ? 'text-amber-500'
                                                        : 'text-muted-foreground',
                                        )}
                                    >
                                        {isPast
                                            ? `−${Math.abs(days)}d`
                                            : isToday
                                                ? 'Hoje'
                                                : `+${days}d`}
                                    </span>
                                    <p className="text-xs text-muted-foreground">
                                        {formatDate(d.dueDate)}
                                    </p>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            )}
        </div>
    );
}
