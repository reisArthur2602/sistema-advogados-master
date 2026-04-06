import { cn } from '@/lib/utils';

export type DeadlineStatus = 'Pendente' | 'Concluido' | 'Perdido' | 'Cancelado';
export type DeadlineType = 'Fatal' | 'NaoFatal';

const statusConfig: Record<DeadlineStatus, { label: string; className: string }> = {
    Pendente: {
        label: 'Pendente',
        className: 'bg-amber-500/10 text-amber-600',
    },
    Concluido: {
        label: 'Concluído',
        className: 'bg-green-500/10 text-green-600',
    },
    Perdido: {
        label: 'Perdido',
        className: 'bg-destructive/10 text-destructive',
    },
    Cancelado: {
        label: 'Cancelado',
        className: 'bg-muted text-muted-foreground',
    },
};

const typeConfig: Record<DeadlineType, { label: string; className: string }> = {
    Fatal: {
        label: 'Fatal',
        className: 'bg-destructive/10 text-destructive',
    },
    NaoFatal: {
        label: 'Não Fatal',
        className: 'bg-blue-500/10 text-blue-600',
    },
};

type StatusProps = {
    status: DeadlineStatus;
    className?: string;
};

type TypeProps = {
    type: DeadlineType;
    className?: string;
};

export function DeadlinesStatusBadge({ status, className }: StatusProps) {
    const config = statusConfig[status];

    return (
        <span
            className={cn(
                'inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium',
                config.className,
                className,
            )}
        >
            {config.label}
        </span>
    );
}

export function DeadlinesTypeBadge({ type, className }: TypeProps) {
    const config = typeConfig[type];

    return (
        <span
            className={cn(
                'inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium',
                config.className,
                className,
            )}
        >
            {config.label}
        </span>
    );
}
