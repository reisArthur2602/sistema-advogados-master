'use client';

import { MembersBadge, type UserRole } from './members-badge';
import { MoreHorizontal, ShieldOff } from 'lucide-react';
import { Button } from '@/components/ui/button';

export type Member = {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    oabNumber?: string | null;
    isActive: boolean;
    createdAt: string;
};

type Props = {
    members: Member[];
};

function initials(name: string) {
    return name
        .split(' ')
        .slice(0, 2)
        .map((n) => n[0])
        .join('')
        .toUpperCase();
}

export function MembersTable({ members }: Props) {
    if (members.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card py-16 text-center">
                <ShieldOff className="mb-3 size-8 text-muted-foreground/50" />
                <p className="text-sm font-medium text-muted-foreground">
                    Nenhum membro cadastrado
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
                            Membro
                        </th>
                        <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                            Papel
                        </th>
                        <th className="hidden px-4 py-3 text-left font-medium text-muted-foreground sm:table-cell">
                            OAB
                        </th>
                        <th className="hidden px-4 py-3 text-left font-medium text-muted-foreground md:table-cell">
                            Status
                        </th>
                        <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                            Desde
                        </th>
                        <th className="px-4 py-3" />
                    </tr>
                </thead>
                <tbody className="divide-y divide-border">
                    {members.map((member) => (
                        <tr
                            key={member.id}
                            className="transition-colors hover:bg-muted/30"
                        >
                            {/* Membro */}
                            <td className="px-4 py-3">
                                <div className="flex items-center gap-3">
                                    <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                                        {initials(member.name)}
                                    </div>
                                    <div className="min-w-0">
                                        <p className="truncate font-medium text-foreground">
                                            {member.name}
                                        </p>
                                        <p className="truncate text-xs text-muted-foreground">
                                            {member.email}
                                        </p>
                                    </div>
                                </div>
                            </td>

                            {/* Papel */}
                            <td className="px-4 py-3">
                                <MembersBadge role={member.role} />
                            </td>

                            {/* OAB */}
                            <td className="hidden px-4 py-3 text-muted-foreground sm:table-cell">
                                {member.oabNumber ?? '—'}
                            </td>

                            {/* Status */}
                            <td className="hidden px-4 py-3 md:table-cell">
                                <span
                                    className={
                                        member.isActive
                                            ? 'inline-flex items-center gap-1.5 text-xs font-medium text-green-600'
                                            : 'inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground'
                                    }
                                >
                                    <span
                                        className={
                                            member.isActive
                                                ? 'size-1.5 rounded-full bg-green-500'
                                                : 'size-1.5 rounded-full bg-muted-foreground/40'
                                        }
                                    />
                                    {member.isActive ? 'Ativo' : 'Inativo'}
                                </span>
                            </td>

                            {/* Desde */}
                            <td className="px-4 py-3 text-muted-foreground">
                                {new Date(member.createdAt).toLocaleDateString('pt-BR', {
                                    day: '2-digit',
                                    month: 'short',
                                    year: 'numeric',
                                })}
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
