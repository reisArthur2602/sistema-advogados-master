'use client';

import { createMovement } from '@/actions/create-movement';
import { Button } from '@/components/ui/button';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2 } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { z } from 'zod';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
} from '@/components/ui/dialog';

const MOVEMENT_TYPES = [
    { value: 'Peticao',   label: 'Petição' },
    { value: 'Audiencia', label: 'Audiência' },
    { value: 'Despacho',  label: 'Despacho' },
    { value: 'Sentenca',  label: 'Sentença' },
    { value: 'Acordao',   label: 'Acórdão' },
    { value: 'Recurso',   label: 'Recurso' },
    { value: 'Citacao',   label: 'Citação' },
    { value: 'Intimacao', label: 'Intimação' },
    { value: 'Outros',    label: 'Outros' },
] as const;

const schema = z.object({
    type: z.enum(
        ['Peticao', 'Audiencia', 'Despacho', 'Sentenca', 'Acordao', 'Recurso', 'Citacao', 'Intimacao', 'Outros'],
        
    ),
    description: z.string().min(1, 'Descrição obrigatória'),
    occurredAt: z.string().min(1, 'Data obrigatória'),
});

type FormData = z.infer<typeof schema>;

type Props = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    processId: string;
    onCreated: () => void;
};

const inputClass =
    'w-full rounded-lg border border-border bg-input/30 px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-colors focus:border-ring focus:ring-3 focus:ring-ring/50 disabled:opacity-50';

export function CaseAddMovementDialog({ open, onOpenChange, processId, onCreated }: Props) {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<FormData>({ resolver: zodResolver(schema) });

    const { mutateAsync, isPending, error } = useMutation({
        mutationFn: (data: FormData) =>
            createMovement({ ...data, processId }),
        onSuccess: () => {
            reset();
            onOpenChange(false);
            onCreated();
            toast.success('Andamento registrado');
        },
    });

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Novo andamento</DialogTitle>
                    <DialogDescription>
                        Registre um andamento processual vinculado a este processo.
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit((d) => mutateAsync(d))} className="flex flex-col gap-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                            <label htmlFor="mv-type" className="mb-1.5 block text-xs font-medium text-foreground">
                                Tipo<span className="ml-0.5 text-destructive">*</span>
                            </label>
                            <select
                                id="mv-type"
                                disabled={isPending}
                                defaultValue=""
                                className={inputClass}
                                {...register('type')}
                            >
                                <option value="" disabled>Selecione…</option>
                                {MOVEMENT_TYPES.map((t) => (
                                    <option key={t.value} value={t.value}>{t.label}</option>
                                ))}
                            </select>
                            {errors.type && <p className="mt-1 text-xs text-destructive">{errors.type.message}</p>}
                        </div>

                        <div>
                            <label htmlFor="mv-occurredAt" className="mb-1.5 block text-xs font-medium text-foreground">
                                Data<span className="ml-0.5 text-destructive">*</span>
                            </label>
                            <input
                                id="mv-occurredAt"
                                type="date"
                                disabled={isPending}
                                className={inputClass}
                                {...register('occurredAt')}
                            />
                            {errors.occurredAt && <p className="mt-1 text-xs text-destructive">{errors.occurredAt.message}</p>}
                        </div>

                        <div className="sm:col-span-2">
                            <label htmlFor="mv-description" className="mb-1.5 block text-xs font-medium text-foreground">
                                Descrição<span className="ml-0.5 text-destructive">*</span>
                            </label>
                            <textarea
                                id="mv-description"
                                rows={4}
                                placeholder="Descreva o andamento processual…"
                                disabled={isPending}
                                className={inputClass}
                                {...register('description')}
                            />
                            {errors.description && <p className="mt-1 text-xs text-destructive">{errors.description.message}</p>}
                        </div>
                    </div>

                    {error && <p className="text-sm text-destructive">{error.message}</p>}

                    <DialogFooter showCloseButton>
                        <Button type="submit" disabled={isPending}>
                            {isPending ? <><Loader2 className="size-4 animate-spin" /> Salvando…</> : 'Registrar andamento'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
