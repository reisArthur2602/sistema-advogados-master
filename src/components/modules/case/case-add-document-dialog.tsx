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

// DocumentCategory enum (ARQUITETURA.md)
const DOCUMENT_CATEGORIES = [
    { value: 'Peticao',    label: 'Petição' },
    { value: 'Contrato',   label: 'Contrato' },
    { value: 'Procuracao', label: 'Procuração' },
    { value: 'Laudo',      label: 'Laudo' },
    { value: 'Sentenca',   label: 'Sentença' },
    { value: 'Outros',     label: 'Outros' },
] as const;

type Props = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    processId: string;
};

const inputClass =
    'w-full rounded-lg border border-border bg-input/30 px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-colors focus:border-ring focus:ring-3 focus:ring-ring/50';

export function CaseAddDocumentDialog({ open, onOpenChange, processId }: Props) {
    const formRef = useRef<HTMLFormElement>(null);
    const [pending, setPending] = useState(false);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setPending(true);

        const data = Object.fromEntries(new FormData(e.currentTarget));

        // TODO: chamar Server Action / API route com `data` e `processId`
        console.log('Novo documento:', { processId, ...data });

        await new Promise((r) => setTimeout(r, 500));

        setPending(false);
        formRef.current?.reset();
        onOpenChange(false);
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Adicionar documento</DialogTitle>
                    <DialogDescription>
                        Faça upload de uma peça processual ou documento vinculado a este processo.
                    </DialogDescription>
                </DialogHeader>

                <form
                    ref={formRef}
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-4"
                >
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        {/* Categoria */}
                        <div>
                            <label
                                htmlFor="category"
                                className="mb-1.5 block text-xs font-medium text-foreground"
                            >
                                Categoria<span className="ml-0.5 text-destructive">*</span>
                            </label>
                            <select
                                id="category"
                                name="category"
                                required
                                defaultValue=""
                                className={inputClass}
                            >
                                <option value="" disabled>Selecione…</option>
                                {DOCUMENT_CATEGORIES.map((cat) => (
                                    <option key={cat.value} value={cat.value}>
                                        {cat.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Versão */}
                        <div>
                            <label
                                htmlFor="version"
                                className="mb-1.5 block text-xs font-medium text-foreground"
                            >
                                Versão
                            </label>
                            <input
                                id="version"
                                name="version"
                                type="number"
                                min={1}
                                defaultValue={1}
                                className={inputClass}
                            />
                        </div>

                        {/* Arquivo */}
                        <div className="sm:col-span-2">
                            <label
                                htmlFor="file"
                                className="mb-1.5 block text-xs font-medium text-foreground"
                            >
                                Arquivo<span className="ml-0.5 text-destructive">*</span>
                            </label>
                            <input
                                id="file"
                                name="file"
                                type="file"
                                required
                                accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
                                className="w-full rounded-lg border border-border bg-input/30 px-3 py-2 text-sm text-foreground outline-none transition-colors file:mr-3 file:rounded file:border-0 file:bg-muted file:px-2 file:py-1 file:text-xs file:font-medium file:text-foreground focus:border-ring focus:ring-3 focus:ring-ring/50"
                            />
                            <p className="mt-1 text-xs text-muted-foreground">
                                PDF, DOC, DOCX, PNG ou JPG
                            </p>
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
                                placeholder="Descreva o documento brevemente…"
                                className={inputClass}
                            />
                        </div>
                    </div>

                    <DialogFooter showCloseButton>
                        <Button type="submit" disabled={pending}>
                            {pending ? 'Enviando…' : 'Adicionar documento'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
