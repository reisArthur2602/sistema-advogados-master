'use client';

import { DeadlinesStatusBadge, DeadlinesTypeBadge, type DeadlineStatus, type DeadlineType } from './deadlines-status-badge';
import { MoreHorizontal, CalendarClock } from 'lucide-react';
import { Button } from '@/components/ui/button';

export type Deadline = {
    id: string;
    title: string;
    type: DeadlineType;
    status: DeadlineStatus;
    dueDate: string;
    processTitle: string;
    processCode: string;
    assigneeName?: string | null;
};

type Props = {
    deadlines: Deadline[];
};

function formatDate(iso: string) {
    return new Date(iso).toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
    });
}

function isDueSoon(iso: string) {
    const diff = new Date(iso).getTime() - Date.now();
    return diff >= 0 && diff <= 3 * 24 * 60 * 60 * 1000;
}

export function DeadlinesTable({ deadlines }: Props) {
    if (deadlines.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card py-16 text-center">
                <CalendarClock className="mb-3 size-8 text-muted-foreground/50" />
                <p className="text-sm font-medium text-muted-foreground">
                    Nenhum prazo cadastrado
                </p>
            </div>
        );
    }

    return (
        <div className="overflow-hidden rounded-xl border border-border bg-card">
            <table className="w-full text-sm">
                <thead>
                    <tr className="border-b border-border bg-muted/40">
                        <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                            Prazo
                        </th>
                        <th className="hidden px-4 py-3 text-left font-medium text-muted-foreground sm:table-cell">
                            Tipo
                        </th>
                        <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                            Status
                        </th>
                        <th className="hidden px-4 py-3 text-left font-medium text-muted-foreground md:table-cell">
                            Vencimento
                        </th>
                        <th className="hidden px-4 py-3 text-left font-medium text-muted-foreground lg:table-cell">
                            Processo
                        </th>
                        <th className="hidden px-4 py-3 text-left font-medium text-muted-foreground lg:table-cell">
                            Responsável
                        </th>
                        <th className="px-4 py-3" />
                    </tr>
                </thead>
                <tbody className="divide-y divide-border">
                    {deadlines.map((d) => (
                        <tr
                            key={d.id}
                            className="relative transition-colors hover:bg-muted/30"
                        >
                            {/* Prazo */}
                            <td className="px-4 py-3">
                                <p className="font-medium text-foreground">{d.title}</p>
                            </td>

                            {/* Tipo */}
                            <td className="hidden px-4 py-3 sm:table-cell">
                                <DeadlinesTypeBadge type={d.type} />
                            </td>

                            {/* Status */}
                            <td className="px-4 py-3">
                                <DeadlinesStatusBadge status={d.status} />
                            </td>

                            {/* Vencimento */}
                            <td className="hidden px-4 py-3 md:table-cell">
                                <span
                                    className={
                                        isDueSoon(d.dueDate) && d.status === 'Pendente'
                                            ? 'font-semibold text-destructive'
                                            : 'text-muted-foreground'
                                    }
                                >
                                    {formatDate(d.dueDate)}
                                </span>
                            </td>

                            {/* Processo */}
                            <td className="hidden px-4 py-3 lg:table-cell">
                                <p className="text-foreground">{d.processTitle}</p>
                                <p className="mt-0.5 font-mono text-xs text-muted-foreground">
                                    {d.processCode}
                                </p>
                            </td>

                            {/* Responsável */}
                            <td className="hidden px-4 py-3 text-muted-foreground lg:table-cell">
                                {d.assigneeName ?? '—'}
                            </td>

                            {/* Ações */}
                            <td className="px-4 py-3 text-right">
                                <Button
                                    variant="ghost"
                                    size="icon-sm"
                                    aria-label="Opções"
                                >
                                    <MoreHorizontal className="size-4" />
                                </Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
