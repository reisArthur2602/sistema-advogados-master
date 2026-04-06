import { ClipboardList, ArrowRight, Circle, AlertCircle, Flame } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export type PendingTask = {
    id: string;
    title: string;
    priority: 'Baixa' | 'Media' | 'Alta' | 'Urgente';
    dueDate?: string | null;
    assigneeName?: string | null;
    processTitle?: string | null;
};

type Props = {
    tasks: PendingTask[];
};

const priorityConfig: Record<
    PendingTask['priority'],
    { label: string; className: string; icon: React.ElementType }
> = {
    Baixa: {
        label: 'Baixa',
        className: 'text-muted-foreground',
        icon: Circle,
    },
    Media: {
        label: 'Média',
        className: 'text-blue-500',
        icon: Circle,
    },
    Alta: {
        label: 'Alta',
        className: 'text-amber-500',
        icon: AlertCircle,
    },
    Urgente: {
        label: 'Urgente',
        className: 'text-destructive',
        icon: Flame,
    },
};

function formatDate(iso: string) {
    return new Date(iso).toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
    });
}

function isDueSoon(iso: string) {
    const diff = new Date(iso).getTime() - Date.now();
    return diff >= 0 && diff <= 3 * 24 * 60 * 60 * 1000;
}

function isOverdue(iso: string) {
    return new Date(iso).getTime() < Date.now();
}

export function DashboardPendingTasks({ tasks }: Props) {
    return (
        <div className="flex flex-col rounded-xl border border-border bg-card">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
                <div className="flex items-center gap-2">
                    <ClipboardList className="size-4 text-muted-foreground" />
                    <span className="text-sm font-semibold text-foreground">
                        Tarefas pendentes
                    </span>
                </div>
                <Link
                    href="/dashboard/tasks"
                    className="flex items-center gap-1 text-xs text-primary hover:underline"
                >
                    Ver todas
                    <ArrowRight className="size-3" />
                </Link>
            </div>

            {/* List */}
            {tasks.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                    <ClipboardList className="mb-2 size-7 text-muted-foreground/40" />
                    <p className="text-sm text-muted-foreground">
                        Nenhuma tarefa pendente
                    </p>
                </div>
            ) : (
                <ul className="divide-y divide-border">
                    {tasks.map((t) => {
                        const cfg = priorityConfig[t.priority];
                        const PriorityIcon = cfg.icon;
                        const overdue = t.dueDate ? isOverdue(t.dueDate) : false;
                        const soon = t.dueDate ? isDueSoon(t.dueDate) : false;

                        return (
                            <li
                                key={t.id}
                                className="flex items-center gap-3 px-4 py-3"
                            >
                                {/* Priority icon */}
                                <PriorityIcon
                                    className={cn('size-4 shrink-0', cfg.className)}
                                />

                                {/* Info */}
                                <div className="min-w-0 flex-1">
                                    <p className="truncate text-sm font-medium text-foreground">
                                        {t.title}
                                    </p>
                                    <p className="flex items-center gap-1 text-xs text-muted-foreground">
                                        <span
                                            className={cn(
                                                'font-medium',
                                                cfg.className,
                                            )}
                                        >
                                            {cfg.label}
                                        </span>
                                        {t.processTitle && (
                                            <>
                                                <span>·</span>
                                                <span className="truncate">{t.processTitle}</span>
                                            </>
                                        )}
                                        {t.assigneeName && (
                                            <>
                                                <span>·</span>
                                                <span>{t.assigneeName}</span>
                                            </>
                                        )}
                                    </p>
                                </div>

                                {/* Due date */}
                                {t.dueDate && (
                                    <span
                                        className={cn(
                                            'shrink-0 text-xs font-medium',
                                            overdue
                                                ? 'text-destructive'
                                                : soon
                                                    ? 'text-amber-600'
                                                    : 'text-muted-foreground',
                                        )}
                                    >
                                        {formatDate(t.dueDate)}
                                    </span>
                                )}
                            </li>
                        );
                    })}
                </ul>
            )}
        </div>
    );
}
