'use client';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { CalendarClock, FileText, Paperclip, Plus, Users } from 'lucide-react';
import { useState } from 'react';
import { CaseAddDeadlineDialog } from './case-add-deadline-dialog';
import { CaseAddDocumentDialog } from './case-add-document-dialog';

type Tab = {
    id: string;
    label: string;
    icon: React.ElementType;
};

const TABS: Tab[] = [
    { id: 'movements', label: 'Andamentos', icon: FileText },
    { id: 'deadlines', label: 'Prazos', icon: CalendarClock },
    { id: 'parties', label: 'Partes', icon: Users },
    { id: 'documents', label: 'Documentos', icon: Paperclip },
];

type Props = {
    processId: string;
};

function EmptyTab({ label }: { label: string }) {
    return (
        <div className="flex items-center justify-center rounded-xl border border-dashed border-border bg-card py-14">
            <p className="text-sm text-muted-foreground">
                Nenhum registro em <span className="font-medium">{label}</span>{' '}
                ainda.
            </p>
        </div>
    );
}

export function CaseDetailTabs({ processId }: Props) {
    const [active, setActive] = useState('movements');
    const [documentOpen, setDocumentOpen] = useState(false);
    const [deadlineOpen, setDeadlineOpen] = useState(false);

    const current = TABS.find((t) => t.id === active)!;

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
                {/* Action bar — aparece apenas nas abas com ação de adição */}
                {active === 'deadlines' && (
                    <div className="flex justify-end">
                        <Button size="sm" onClick={() => setDeadlineOpen(true)}>
                            <Plus className="size-3.5" />
                            Novo prazo
                        </Button>
                    </div>
                )}

                {active === 'documents' && (
                    <div className="flex justify-end">
                        <Button size="sm" onClick={() => setDocumentOpen(true)}>
                            <Plus className="size-3.5" />
                            Adicionar documento
                        </Button>
                    </div>
                )}

                <EmptyTab label={current.label} />
            </div>

            {/* Dialogs */}
            <CaseAddDeadlineDialog
                open={deadlineOpen}
                onOpenChange={setDeadlineOpen}
                processId={processId}
            />
            <CaseAddDocumentDialog
                open={documentOpen}
                onOpenChange={setDocumentOpen}
                processId={processId}
            />
        </div>
    );
}
