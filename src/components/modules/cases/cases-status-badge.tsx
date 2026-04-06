import { cn } from '@/lib/utils';

export type ProcessStatus = 'Ativo' | 'Suspenso' | 'Arquivado' | 'Encerrado';

const statusConfig: Record<ProcessStatus, { label: string; className: string }> = {
    Ativo: {
        label: 'Ativo',
        className: 'bg-green-500/10 text-green-600',
    },
    Suspenso: {
        label: 'Suspenso',
        className: 'bg-amber-500/10 text-amber-600',
    },
    Arquivado: {
        label: 'Arquivado',
        className: 'bg-muted text-muted-foreground',
    },
    Encerrado: {
        label: 'Encerrado',
        className: 'bg-destructive/10 text-destructive',
    },
};

type Props = {
    status: ProcessStatus;
    className?: string;
};

export function CasesStatusBadge({ status, className }: Props) {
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
