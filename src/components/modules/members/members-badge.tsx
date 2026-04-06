import { cn } from '@/lib/utils';

export type UserRole = 'Socio' | 'Advogado' | 'Estagiario' | 'Administrativo';

const roleConfig: Record<UserRole, { label: string; className: string }> = {
    Socio: {
        label: 'Sócio',
        className: 'bg-primary/10 text-primary',
    },
    Advogado: {
        label: 'Advogado',
        className: 'bg-blue-500/10 text-blue-600',
    },
    Estagiario: {
        label: 'Estagiário',
        className: 'bg-amber-500/10 text-amber-600',
    },
    Administrativo: {
        label: 'Administrativo',
        className: 'bg-purple-500/10 text-purple-600',
    },
};

type Props = {
    role: UserRole;
    className?: string;
};

export function MembersBadge({ role, className }: Props) {
    const config = roleConfig[role];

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
