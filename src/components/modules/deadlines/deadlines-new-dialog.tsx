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

const DEADLINE_TYPES = [
    { value: 'Fatal', label: 'Fatal' },
    { value: 'NaoFatal', label: 'Não Fatal' },
] as const;

type FormField = {
    label: string;
    name: string;
    type?: string;
    placeholder?: string;
    required?: boolean;
    element?: 'select' | 'textarea';
    options?: readonly { value: string; label: string }[];
    fullWidth?: boolean;
};

const FIELDS: FormField[] = [
    {
        label: 'Título do prazo',
        name: 'title',
        placeholder: 'Ex: Prazo para contestação',
        required: true,
        fullWidth: true,
    },
    {
        label: 'Tipo',
        name: 'type',
        element: 'select',
        required: true,
        options: DEADLINE_TYPES,
    },
    {
        label: 'Data de vencimento',
        name: 'dueDate',
        type: 'date',
        required: true,
    },
    {
        label: 'Alertar (dias antes)',
        name: 'alertDays',
        type: 'number',
        placeholder: '3',
    },
    {
        label: 'Descrição',
        name: 'description',
        element: 'textarea',
        placeholder: 'Detalhes sobre o prazo...',
        fullWidth: true,
    },
];

type Props = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
};

const inputClass =
    'w-full rounded-lg border border-border bg-input/30 px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-colors focus:border-ring focus:ring-3 focus:ring-ring/50';

export function DeadlinesNewDialog({ open, onOpenChange }: Props) {
    const formRef = useRef<HTMLFormElement>(null);
    const [pending, setPending] = useState(false);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setPending(true);

        const data = Object.fromEntries(new FormData(e.currentTarget));

        // TODO: chamar Server Action / API route com `data`
        console.log('Novo prazo:', data);

        await new Promise((r) => setTimeout(r, 500));

        setPending(false);
        formRef.current?.reset();
        onOpenChange(false);
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-lg">
                <DialogHeader>
                    <DialogTitle>Novo prazo</DialogTitle>
                    <DialogDescription>
                        Preencha os dados para cadastrar um novo prazo processual.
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
                                className={field.fullWidth ? 'sm:col-span-2' : ''}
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
                            {pending ? 'Salvando…' : 'Criar prazo'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
