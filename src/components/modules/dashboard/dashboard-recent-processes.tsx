import { FolderOpen, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export type RecentProcess = {
    id: string;
    internalCode: string;
    title: string;
    clientName: string;
    status: 'Ativo' | 'Suspenso' | 'Arquivado' | 'Encerrado';
    court?: string | null;
    updatedAt: string;
};

type Props = {
    processes: RecentProcess[];
};

const statusStyle: Record<RecentProcess['status'], string> = {
    Ativo: 'bg-green-500/10 text-green-700',
    Suspenso: 'bg-amber-500/10 text-amber-700',
    Arquivado: 'bg-muted text-muted-foreground',
    Encerrado: 'bg-destructive/10 text-destructive',
};

const statusLabel: Record<RecentProcess['status'], string> = {
    Ativo: 'Ativo',
    Suspenso: 'Suspenso',
    Arquivado: 'Arquivado',
    Encerrado: 'Encerrado',
};

function timeAgo(iso: string) {
    const diff = Date.now() - new Date(iso).getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    if (days === 0) return 'hoje';
    if (days === 1) return 'ontem';
    if (days < 7) return `${days}d atrás`;
    if (days < 30) return `${Math.floor(days / 7)}sem atrás`;
    return `${Math.floor(days / 30)}m atrás`;
}

export function DashboardRecentProcesses({ processes }: Props) {
    return (
        <div className="flex flex-col rounded-xl border border-border bg-card">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
                <div className="flex items-center gap-2">
                    <FolderOpen className="size-4 text-muted-foreground" />
                    <span className="text-sm font-semibold text-foreground">
                        Processos recentes
                    </span>
                </div>
                <Link
                    href="/dashboard/cases"
                    className="flex items-center gap-1 text-xs text-primary hover:underline"
                >
                    Ver todos
                    <ArrowRight className="size-3" />
                </Link>
            </div>

            {/* List */}
            {processes.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                    <FolderOpen className="mb-2 size-7 text-muted-foreground/40" />
                    <p className="text-sm text-muted-foreground">Nenhum processo encontrado</p>
                </div>
            ) : (
                <ul className="divide-y divide-border">
                    {processes.map((p) => (
                        <li key={p.id}>
                            <Link
                                href={`/dashboard/cases/${p.id}`}
                                className="flex items-center gap-3 px-4 py-3 transition-colors hover:bg-muted/30"
                            >
                                {/* Icon */}
                                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted">
                                    <FolderOpen className="size-4 text-muted-foreground" />
                                </span>

                                {/* Info */}
                                <div className="min-w-0 flex-1">
                                    <p className="truncate text-sm font-medium text-foreground">
                                        {p.title}
                                    </p>
                                    <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                        <span className="font-mono">{p.internalCode}</span>
                                        <span>·</span>
                                        <span className="truncate">{p.clientName}</span>
                                        {p.court && (
                                            <>
                                                <span>·</span>
                                                <span>{p.court}</span>
                                            </>
                                        )}
                                    </p>
                                </div>

                                {/* Right side */}
                                <div className="flex shrink-0 flex-col items-end gap-1">
                                    <span
                                        className={cn(
                                            'rounded-md px-2 py-0.5 text-xs font-medium',
                                            statusStyle[p.status],
                                        )}
                                    >
                                        {statusLabel[p.status]}
                                    </span>
                                    <span className="text-xs text-muted-foreground">
                                        {timeAgo(p.updatedAt)}
                                    </span>
                                </div>
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
