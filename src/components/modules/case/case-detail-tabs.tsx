'use client';

import { getProcessDeadlines, getProcessMovements, getProcessParties } from '@/actions/get-process-tabs';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import {
    CalendarClock,
    FileText,
    Paperclip,
    Plus,
    Users,
} from 'lucide-react';
import { useState } from 'react';
import { CaseAddDeadlineDialog } from './case-add-deadline-dialog';
import { CaseAddMovementDialog } from './case-add-movement-dialog';

type Tab = { id: string; label: string; icon: React.ElementType };

const TABS: Tab[] = [
    { id: 'movements', label: 'Andamentos', icon: FileText },
    { id: 'deadlines', label: 'Prazos', icon: CalendarClock },
    { id: 'parties', label: 'Partes', icon: Users },
    { id: 'documents', label: 'Documentos', icon: Paperclip },
];

const MOVEMENT_LABELS: Record<string, string> = {
    Peticao: 'Petição', Audiencia: 'Audiência', Despacho: 'Despacho',
    Sentenca: 'Sentença', Acordao: 'Acórdão', Recurso: 'Recurso',
    Citacao: 'Citação', Intimacao: 'Intimação', Outros: 'Outros',
};

const DEADLINE_STATUS_CLASS: Record<string, string> = {
    Pendente: 'bg-amber-500/10 text-amber-600',
    Concluido: 'bg-green-500/10 text-green-600',
    Perdido: 'bg-destructive/10 text-destructive',
    Cancelado: 'bg-muted text-muted-foreground',
};

const PARTY_ROLE_LABELS: Record<string, string> = {
    Autor: 'Autor', Reu: 'Réu', Terceiro: 'Terceiro',
    Assistente: 'Assistente', Opoente: 'Opoente',
};

type Props = { processId: string };

function EmptyState({ label }: { label: string }) {
    return (
        <div className="flex items-center justify-center rounded-xl border border-dashed border-border bg-card py-14">
            <p className="text-sm text-muted-foreground">
                Nenhum registro em <span className="font-medium">{label}</span> ainda.
            </p>
        </div>
    );
}

function TabSkeleton() {
    return (
        <div className="flex flex-col gap-2 rounded-xl border border-border bg-card p-4">
            {[1, 2, 3].map((i) => (
                <div key={i} className="h-12 animate-pulse rounded-lg bg-muted" />
            ))}
        </div>
    );
}

// ─── Tab contents ────────────────────────────────────────────────────────────

function MovementsTab({ processId }: { processId: string }) {
    const { data, isLoading } = useQuery({
        queryKey: ['movements', processId],
        queryFn: () => getProcessMovements(processId),
    });

    if (isLoading) return <TabSkeleton />;
    if (!data?.length) return <EmptyState label="Andamentos" />;

    return (
        <div className="flex flex-col divide-y divide-border rounded-xl border border-border bg-card">
            {data.map((m) => (
                <div key={m.id} className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex flex-col gap-0.5">
                        <span className="text-xs font-medium text-muted-foreground">
                            {MOVEMENT_LABELS[m.type] ?? m.type}
                        </span>
                        <p className="text-sm text-foreground">{m.description}</p>
                        <p className="text-xs text-muted-foreground">Por {m.user.name}</p>
                    </div>
                    <time className="shrink-0 text-xs text-muted-foreground sm:text-right">
                        {new Date(m.occurredAt).toLocaleDateString('pt-BR')}
                    </time>
                </div>
            ))}
        </div>
    );
}

function DeadlinesTab({ processId }: { processId: string }) {
    const { data, isLoading } = useQuery({
        queryKey: ['deadlines', processId],
        queryFn: () => getProcessDeadlines(processId),
    });

    if (isLoading) return <TabSkeleton />;
    if (!data?.length) return <EmptyState label="Prazos" />;

    return (
        <div className="flex flex-col divide-y divide-border rounded-xl border border-border bg-card">
            {data.map((d) => (
                <div key={d.id} className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex flex-col gap-0.5">
                        <div className="flex items-center gap-2">
                            <span className="text-sm font-medium text-foreground">{d.title}</span>
                            <span className={cn(
                                'inline-flex items-center rounded-md px-1.5 py-0.5 text-xs font-medium',
                                DEADLINE_STATUS_CLASS[d.status] ?? 'bg-muted text-muted-foreground'
                            )}>
                                {d.status}
                            </span>
                            <span className="text-xs text-muted-foreground">
                                {d.type === 'Fatal' ? '· Fatal' : '· Não Fatal'}
                            </span>
                        </div>
                        {d.description && <p className="text-xs text-muted-foreground">{d.description}</p>}
                        {d.assignee && <p className="text-xs text-muted-foreground">Responsável: {d.assignee.name}</p>}
                    </div>
                    <time className="shrink-0 text-xs text-muted-foreground sm:text-right">
                        {new Date(d.dueDate).toLocaleDateString('pt-BR')}
                    </time>
                </div>
            ))}
        </div>
    );
}

function PartiesTab({ processId }: { processId: string }) {
    const { data, isLoading } = useQuery({
        queryKey: ['parties', processId],
        queryFn: () => getProcessParties(processId),
    });

    if (isLoading) return <TabSkeleton />;
    if (!data?.length) return <EmptyState label="Partes" />;

    return (
        <div className="flex flex-col divide-y divide-border rounded-xl border border-border bg-card">
            {data.map((p) => (
                <div key={p.id} className="flex flex-col gap-0.5 px-4 py-3 sm:flex-row sm:items-center sm:gap-4">
                    <span className="w-24 shrink-0 text-xs font-medium text-muted-foreground">
                        {PARTY_ROLE_LABELS[p.role] ?? p.role}
                    </span>
                    <div className="flex flex-1 flex-col gap-0.5">
                        <span className="text-sm font-medium text-foreground">{p.name}</span>
                        {p.cpfCnpj && <span className="font-mono text-xs text-muted-foreground">{p.cpfCnpj}</span>}
                    </div>
                    {p.lawyer && (
                        <span className="text-xs text-muted-foreground">Adv: {p.lawyer}</span>
                    )}
                </div>
            ))}
        </div>
    );
}

// ─── Main component ───────────────────────────────────────────────────────────

export function CaseDetailTabs({ processId }: Props) {
    const [active, setActive] = useState('movements');
    const [movementOpen, setMovementOpen] = useState(false);
    const [deadlineOpen, setDeadlineOpen] = useState(false);
    const queryClient = useQueryClient();

    return (
        <div className="flex flex-col gap-4">
            {/* Tab bar */}
            <div className="flex gap-1 overflow-x-auto rounded-xl border border-border bg-card p-1">
                {TABS.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActive(tab.id)}
                        className={cn(
                            'flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors',
                            active === tab.id
                                ? 'bg-primary text-primary-foreground'
                                : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                        )}
                    >
                        <tab.icon className="size-3.5" />
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Tab content */}
            <div className="flex flex-col gap-3">
                {active === 'movements' && (
                    <>
                        <div className="flex justify-end">
                            <Button size="sm" onClick={() => setMovementOpen(true)}>
                                <Plus className="size-3.5" />
                                Novo andamento
                            </Button>
                        </div>
                        <MovementsTab processId={processId} />
                    </>
                )}

                {active === 'deadlines' && (
                    <>
                        <div className="flex justify-end">
                            <Button size="sm" onClick={() => setDeadlineOpen(true)}>
                                <Plus className="size-3.5" />
                                Novo prazo
                            </Button>
                        </div>
                        <DeadlinesTab processId={processId} />
                    </>
                )}

                {active === 'parties' && <PartiesTab processId={processId} />}

                {active === 'documents' && <EmptyState label="Documentos" />}
            </div>

            {/* Dialogs */}
            <CaseAddMovementDialog
                open={movementOpen}
                onOpenChange={setMovementOpen}
                processId={processId}
                onCreated={() => queryClient.invalidateQueries({ queryKey: ['movements', processId] })}
            />
            <CaseAddDeadlineDialog
                open={deadlineOpen}
                onOpenChange={setDeadlineOpen}
                processId={processId}
                onCreated={() => queryClient.invalidateQueries({ queryKey: ['deadlines', processId] })}
            />
        </div>
    );
}
