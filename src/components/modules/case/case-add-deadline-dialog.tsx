'use client';

import { useRef, useState } from 'react';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

// Enums do schema (ARQUITETURA.md)
const DEADLINE_TYPES = [
    { value: 'Fatal',    label: 'Fatal — extingue direito se perdido' },
    { value: 'NaoFatal', label: 'Não Fatal — relevante mas não extintivo' },
] as const;

type Props = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    processId: string;
};

const inputClass =
    'w-full rounded-lg border border-border bg-input/30 px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-colors focus:border-ring focus:ring-3 focus:ring-ring/50';

export function CaseAddDeadlineDialog({ open, onOpenChange, processId }: Props) {
    const formRef = useRef<HTMLFormElement>(null);
    const [pending, setPending] = useState(false);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setPending(true);

        const data = Object.fromEntries(new FormData(e.currentTarget));

        // TODO: chamar Server Action / API route com `data` e `processId`
        console.log('Novo prazo:', { processId, ...data });

        await new Promise((r) => setTimeout(r, 500));

        setPending(false);
        formRef.current?.reset();
        onOpenChange(false);
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Adicionar prazo</DialogTitle>
                    <DialogDescription>
                        Registre um prazo fatal ou não fatal vinculado a este processo.
                    </DialogDescription>
                </DialogHeader>

                <form
                    ref={formRef}
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-4"
                >
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        {/* Título */}
                        <div className="sm:col-span-2">
                            <label
                                htmlFor="title"
                                className="mb-1.5 block text-xs font-medium text-foreground"
                            >
                                Título<span className="ml-0.5 text-destructive">*</span>
                            </label>
                            <input
                                id="title"
                                name="title"
                                type="text"
                                required
                                placeholder="Ex: Prazo para contestação"
                                className={inputClass}
                            />
                        </div>

                        {/* Tipo */}
                        <div>
                            <label
                                htmlFor="type"
                                className="mb-1.5 block text-xs font-medium text-foreground"
                            >
                                Tipo<span className="ml-0.5 text-destructive">*</span>
                            </label>
                            <select
                                id="type"
                                name="type"
                                required
                                defaultValue=""
                                className={inputClass}
                            >
                                <option value="" disabled>Selecione…</option>
                                {DEADLINE_TYPES.map((dt) => (
                                    <option key={dt.value} value={dt.value}>
                                        {dt.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Data de vencimento */}
                        <div>
                            <label
                                htmlFor="dueDate"
                                className="mb-1.5 block text-xs font-medium text-foreground"
                            >
                                Vencimento<span className="ml-0.5 text-destructive">*</span>
                            </label>
                            <input
                                id="dueDate"
                                name="dueDate"
                                type="date"
                                required
                                className={inputClass}
                            />
                        </div>

                        {/* Alertar X dias antes */}
                        <div>
                            <label
                                htmlFor="alertDays"
                                className="mb-1.5 block text-xs font-medium text-foreground"
                            >
                                Alertar (dias antes)
                            </label>
                            <input
                                id="alertDays"
                                name="alertDays"
                                type="number"
                                min={1}
                                defaultValue={3}
                                className={inputClass}
                            />
                        </div>

                        {/* Responsável (assignedTo) */}
                        <div>
                            <label
                                htmlFor="assignedTo"
                                className="mb-1.5 block text-xs font-medium text-foreground"
                            >
                                Responsável
                            </label>
                            <input
                                id="assignedTo"
                                name="assignedTo"
                                type="text"
                                placeholder="Nome do advogado"
                                className={inputClass}
                            />
                        </div>

                        {/* Descrição */}
                        <div className="sm:col-span-2">
                            <label
                                htmlFor="description"
                                className="mb-1.5 block text-xs font-medium text-foreground"
                            >
                                Descrição
                            </label>
                            <textarea
                                id="description"
                                name="description"
                                rows={3}
                                placeholder="Detalhes adicionais sobre o prazo…"
                                className={inputClass}
                            />
                        </div>
                    </div>

                    <DialogFooter showCloseButton>
                        <Button type="submit" disabled={pending}>
                            {pending ? 'Salvando…' : 'Adicionar prazo'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
