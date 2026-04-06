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
const PHASES = [
    { value: 'Conhecimento', label: 'Conhecimento' },
    { value: 'Recursal', label: 'Recursal' },
    { value: 'Execucao', label: 'Execução' },
    { value: 'Cautelar', label: 'Cautelar' },
    { value: 'Extrajudicial', label: 'Extrajudicial' },
] as const;

type FormField = {
    label: string;
    name: string;
    type?: string;
    placeholder?: string;
    required?: boolean;
    element?: 'select' | 'textarea';
    options?: readonly { value: string; label: string }[];
};

const FIELDS: FormField[] = [
    {
        label: 'Título do processo',
        name: 'title',
        placeholder: 'Ex: Rescisão Contratual c/c Danos Morais',
        required: true,
    },
    {
        label: 'Código interno',
        name: 'internalCode',
        placeholder: 'Ex: JG-2024-001',
        required: true,
    },
    {
        label: 'Número CNJ',
        name: 'cnjNumber',
        placeholder: '0000000-00.0000.0.00.0000',
    },
    {
        label: 'Fase',
        name: 'phase',
        element: 'select',
        required: true,
        options: PHASES,
    },
    {
        label: 'Assunto / Matéria',
        name: 'subject',
        placeholder: 'Ex: Direito do Trabalho — Verbas Rescisórias',
    },
    {
        label: 'Tribunal',
        name: 'court',
        placeholder: 'Ex: TJSP, TRT2, STJ',
    },
    {
        label: 'Vara / Câmara',
        name: 'courtBranch',
        placeholder: 'Ex: 3ª Vara Cível',
    },
    {
        label: 'Data de distribuição',
        name: 'distributedAt',
        type: 'date',
    },
    {
        label: 'Valor da causa (R$)',
        name: 'valueOfCause',
        type: 'number',
        placeholder: '0,00',
    },
    {
        label: 'Observações',
        name: 'notes',
        element: 'textarea',
        placeholder: 'Informações adicionais sobre o processo...',
    },
];

type Props = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
};

const inputClass =
    'w-full rounded-lg border border-border bg-input/30 px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-colors focus:border-ring focus:ring-3 focus:ring-ring/50';

export function CasesNewDialog({ open, onOpenChange }: Props) {
    const formRef = useRef<HTMLFormElement>(null);
    const [pending, setPending] = useState(false);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setPending(true);

        const data = Object.fromEntries(new FormData(e.currentTarget));

        // TODO: chamar Server Action / API route com `data`
        console.log('Novo processo:', data);

        await new Promise((r) => setTimeout(r, 500)); // simula latência

        setPending(false);
        formRef.current?.reset();
        onOpenChange(false);
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-lg">
                <DialogHeader>
                    <DialogTitle>Novo processo</DialogTitle>
                    <DialogDescription>
                        Preencha os dados para cadastrar um novo processo no escritório.
                    </DialogDescription>
                </DialogHeader>

                <form
                    ref={formRef}
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-4"
                >
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        {FIELDS.map((field) => (
                            <div
                                key={field.name}
                                className={
                                    field.element === 'textarea' || field.name === 'title'
                                        ? 'sm:col-span-2'
                                        : ''
                                }
                            >
                                <label
                                    htmlFor={field.name}
                                    className="mb-1.5 block text-xs font-medium text-foreground"
                                >
                                    {field.label}
                                    {field.required && (
                                        <span className="ml-0.5 text-destructive">*</span>
                                    )}
                                </label>

                                {field.element === 'select' ? (
                                    <select
                                        id={field.name}
                                        name={field.name}
                                        required={field.required}
                                        defaultValue=""
                                        className={inputClass}
                                    >
                                        <option value="" disabled>
                                            Selecione…
                                        </option>
                                        {field.options?.map((opt) => (
                                            <option key={opt.value} value={opt.value}>
                                                {opt.label}
                                            </option>
                                        ))}
                                    </select>
                                ) : field.element === 'textarea' ? (
                                    <textarea
                                        id={field.name}
                                        name={field.name}
                                        rows={3}
                                        placeholder={field.placeholder}
                                        className={inputClass}
                                    />
                                ) : (
                                    <input
                                        id={field.name}
                                        name={field.name}
                                        type={field.type ?? 'text'}
                                        required={field.required}
                                        placeholder={field.placeholder}
                                        className={inputClass}
                                    />
                                )}
                            </div>
                        ))}
                    </div>

                    <DialogFooter showCloseButton>
                        <Button type="submit" disabled={pending}>
                            {pending ? 'Salvando…' : 'Criar processo'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
