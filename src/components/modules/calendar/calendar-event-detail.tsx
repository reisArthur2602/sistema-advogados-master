'use client';

import { X, Calendar, FileText, AlertTriangle, CheckCircle2, Clock, XCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import type { CalendarDeadline } from './calendar-types';

type Props = {
    deadline: CalendarDeadline | null;
    onClose: () => void;
};

const statusIcon = {
    Pendente: <Clock className="size-4 text-amber-500" />,
    Concluido: <CheckCircle2 className="size-4 text-green-600" />,
    Perdido: <XCircle className="size-4 text-destructive" />,
    Cancelado: <XCircle className="size-4 text-muted-foreground" />,
};

const statusLabel = {
    Pendente: 'Pendente',
    Concluido: 'Concluído',
    Perdido: 'Perdido',
    Cancelado: 'Cancelado',
};

const typeLabel = {
    Fatal: 'Prazo Fatal',
    NaoFatal: 'Prazo Não Fatal',
};

const typeBadge: Record<CalendarDeadline['type'], string> = {
    Fatal: 'bg-destructive/10 text-destructive',
    NaoFatal: 'bg-blue-500/10 text-blue-700',
};

export function CalendarEventDetail({ deadline, onClose }: Props) {
    if (!deadline) return null;

    const dueDate = new Date(deadline.dueDate);
    const formattedDate = dueDate.toLocaleDateString('pt-BR', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });

    const now = new Date();
    const diff = dueDate.getTime() - now.getTime();
    const daysLeft = Math.ceil(diff / (1000 * 60 * 60 * 24));
    const isPast = diff < 0;
    const isDueSoon = diff >= 0 && diff <= 3 * 24 * 60 * 60 * 1000;

    return (
        <div className="flex h-full w-72 shrink-0 flex-col border-l border-border bg-card">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
                <span className="text-sm font-semibold text-foreground">Detalhes do Prazo</span>
                <Button variant="ghost" size="icon-sm" onClick={onClose} aria-label="Fechar">
                    <X className="size-4" />
                </Button>
            </div>

            {/* Content */}
            <div className="flex flex-1 flex-col gap-5 overflow-y-auto p-4">
                {/* Title + type badge */}
                <div>
                    <span
                        className={cn(
                            'mb-2 inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium',
                            typeBadge[deadline.type],
                        )}
                    >
                        {deadline.type === 'Fatal' && (
                            <AlertTriangle className="mr-1 size-3" />
                        )}
                        {typeLabel[deadline.type]}
                    </span>
                    <h3 className="text-base font-semibold leading-snug text-foreground">
                        {deadline.title}
                    </h3>
                    {deadline.description && (
                        <p className="mt-1.5 text-sm text-muted-foreground">{deadline.description}</p>
                    )}
                </div>

                {/* Info rows */}
                <div className="flex flex-col gap-3">
                    <div className="flex items-start gap-3">
                        <Calendar className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                        <div>
                            <p className="text-xs text-muted-foreground">Vencimento</p>
                            <p className="mt-0.5 text-sm font-medium capitalize text-foreground">
                                {formattedDate}
                            </p>
                            {deadline.status === 'Pendente' && (
                                <p
                                    className={cn(
                                        'mt-0.5 text-xs font-medium',
                                        isPast
                                            ? 'text-destructive'
                                            : isDueSoon
                                                ? 'text-amber-600'
                                                : 'text-muted-foreground',
                                    )}
                                >
                                    {isPast
                                        ? `Vencido há ${Math.abs(daysLeft)} dia${Math.abs(daysLeft) !== 1 ? 's' : ''}`
                                        : daysLeft === 0
                                            ? 'Vence hoje'
                                            : `Vence em ${daysLeft} dia${daysLeft !== 1 ? 's' : ''}`}
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="flex items-start gap-3">
                        {statusIcon[deadline.status]}
                        <div>
                            <p className="text-xs text-muted-foreground">Status</p>
                            <p className="mt-0.5 text-sm font-medium text-foreground">
                                {statusLabel[deadline.status]}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-start gap-3">
                        <FileText className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                        <div>
                            <p className="text-xs text-muted-foreground">Processo</p>
                            <p className="mt-0.5 text-sm font-medium text-foreground">
                                {deadline.processTitle}
                            </p>
                            <p className="font-mono text-xs text-muted-foreground">
                                {deadline.processCode}
                            </p>
                        </div>
                    </div>

                    {deadline.alertDays > 0 && (
                        <div className="flex items-start gap-3">
                            <AlertTriangle className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                            <div>
                                <p className="text-xs text-muted-foreground">Alerta</p>
                                <p className="mt-0.5 text-sm text-foreground">
                                    {deadline.alertDays} dia{deadline.alertDays !== 1 ? 's' : ''} antes
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
