'use client';

import { cn } from '@/lib/utils';
import type { CalendarDeadline } from './calendar-types';

type Props = {
    deadline: CalendarDeadline;
    onClick: (deadline: CalendarDeadline) => void;
    compact?: boolean;
};

const eventColor: Record<CalendarDeadline['type'], Record<CalendarDeadline['status'], string>> = {
    Fatal: {
        Pendente: 'bg-destructive/15 text-destructive border-destructive/30 hover:bg-destructive/25',
        Concluido: 'bg-green-500/15 text-green-700 border-green-500/30 hover:bg-green-500/25',
        Perdido: 'bg-destructive/30 text-destructive border-destructive/50 hover:bg-destructive/40',
        Cancelado: 'bg-muted text-muted-foreground border-border hover:bg-muted/80',
    },
    NaoFatal: {
        Pendente: 'bg-blue-500/15 text-blue-700 border-blue-500/30 hover:bg-blue-500/25',
        Concluido: 'bg-green-500/15 text-green-700 border-green-500/30 hover:bg-green-500/25',
        Perdido: 'bg-orange-500/15 text-orange-700 border-orange-500/30 hover:bg-orange-500/25',
        Cancelado: 'bg-muted text-muted-foreground border-border hover:bg-muted/80',
    },
};

export function CalendarEventChip({ deadline, onClick, compact = false }: Props) {
    const colorClass = eventColor[deadline.type][deadline.status];

    return (
        <button
            onClick={() => onClick(deadline)}
            className={cn(
                'flex w-full items-center gap-1 rounded border px-1.5 py-0.5 text-left text-xs font-medium transition-colors',
                colorClass,
                compact ? 'truncate' : '',
            )}
            title={deadline.title}
        >
            {!compact && (
                <span
                    className={cn(
                        'inline-block size-1.5 shrink-0 rounded-full',
                        deadline.type === 'Fatal' ? 'bg-destructive' : 'bg-blue-500',
                        deadline.status === 'Concluido' ? 'bg-green-500' : '',
                        deadline.status === 'Cancelado' ? 'bg-muted-foreground' : '',
                    )}
                />
            )}
            <span className="truncate">{deadline.title}</span>
        </button>
    );
}
