import { cn } from '@/lib/utils';

export type ProcessPhase =
    | 'Conhecimento'
    | 'Recursal'
    | 'Execucao'
    | 'Cautelar'
    | 'Extrajudicial';

const phaseConfig: Record<ProcessPhase, { label: string; className: string }> = {
    Conhecimento: {
        label: 'Conhecimento',
        className: 'bg-blue-500/10 text-blue-600',
    },
    Recursal: {
        label: 'Recursal',
        className: 'bg-purple-500/10 text-purple-600',
    },
    Execucao: {
        label: 'Execução',
        className: 'bg-orange-500/10 text-orange-600',
    },
    Cautelar: {
        label: 'Cautelar',
        className: 'bg-cyan-500/10 text-cyan-600',
    },
    Extrajudicial: {
        label: 'Extrajudicial',
        className: 'bg-muted text-muted-foreground',
    },
};

type Props = {
    phase: ProcessPhase;
    className?: string;
};

export function CasesPhaseBadge({ phase, className }: Props) {
    const config = phaseConfig[phase];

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
