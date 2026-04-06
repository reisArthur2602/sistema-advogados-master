'use client';

import Link from 'next/link';
import { CasesStatusBadge, type ProcessStatus } from './cases-status-badge';
import { CasesPhaseBadge, type ProcessPhase } from './cases-phase-badge';
import { MoreHorizontal, FolderOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';

export type Case = {
    id: string;
    internalCode: string;
    title: string;
    cnjNumber?: string | null;
    phase: ProcessPhase;
    status: ProcessStatus;
    court?: string | null;
    clientName: string;
    responsibleName: string;
    distributedAt?: string | null;
};

type Props = {
    cases: Case[];
};

export function CasesTable({ cases }: Props) {
    if (cases.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card py-16 text-center">
                <FolderOpen className="mb-3 size-8 text-muted-foreground/50" />
                <p className="text-sm font-medium text-muted-foreground">
                    Nenhum processo cadastrado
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
                            Processo
                        </th>
                        <th className="hidden px-4 py-3 text-left font-medium text-muted-foreground sm:table-cell">
                            Fase
                        </th>
                        <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                            Status
                        </th>
                        <th className="hidden px-4 py-3 text-left font-medium text-muted-foreground md:table-cell">
                            Cliente
                        </th>
                        <th className="hidden px-4 py-3 text-left font-medium text-muted-foreground lg:table-cell">
                            Responsável
                        </th>
                        <th className="hidden px-4 py-3 text-left font-medium text-muted-foreground lg:table-cell">
                            Tribunal
                        </th>
                        <th className="px-4 py-3" />
                    </tr>
                </thead>
                <tbody className="divide-y divide-border">
                    {cases.map((c) => (
                        <tr
                            key={c.id}
                            className="relative transition-colors hover:bg-muted/30"
                        >
                            {/* Processo */}
                            <td className="px-4 py-3">
                                <Link
                                    href={`/dashboard/cases/${c.id}`}
                                    className="block after:absolute after:inset-0"
                                >
                                    <p className="font-medium text-foreground">{c.title}</p>
                                    <p className="mt-0.5 font-mono text-xs text-muted-foreground">
                                        {c.cnjNumber ?? c.internalCode}
                                    </p>
                                </Link>
                            </td>

                            {/* Fase */}
                            <td className="hidden px-4 py-3 sm:table-cell">
                                <CasesPhaseBadge phase={c.phase} />
                            </td>

                            {/* Status */}
                            <td className="px-4 py-3">
                                <CasesStatusBadge status={c.status} />
                            </td>

                            {/* Cliente */}
                            <td className="hidden px-4 py-3 text-muted-foreground md:table-cell">
                                {c.clientName}
                            </td>

                            {/* Responsável */}
                            <td className="hidden px-4 py-3 text-muted-foreground lg:table-cell">
                                {c.responsibleName}
                            </td>

                            {/* Tribunal */}
                            <td className="hidden px-4 py-3 text-muted-foreground lg:table-cell">
                                {c.court ?? '—'}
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
