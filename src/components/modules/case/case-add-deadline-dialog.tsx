'use client';

import { createDeadline } from '@/actions/create-deadline';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { Loader2 } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import z from 'zod/v3';
import { DeadlineType } from '../../../../generated/prisma/enums';

const schema = z.object({
    title: z.string().min(1, 'Título obrigatório'),
    type: z.enum(['Fatal', 'NaoFatal'] as [DeadlineType, ...DeadlineType[]]),
    dueDate: z.string().min(1, 'Vencimento obrigatório'),
    alertDays: z.coerce.number().int().min(1),
    description: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

const DEADLINE_TYPES = [
    { value: 'Fatal', label: 'Fatal — extingue direito se perdido' },
    { value: 'NaoFatal', label: 'Não Fatal — relevante mas não extintivo' },
] as const;

type Props = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    processId: string;
    onCreated: () => void;
};

const inputClass =
    'w-full rounded-lg border border-border bg-input/30 px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground outline-none transition-colors focus:border-ring focus:ring-3 focus:ring-ring/50 disabled:opacity-50';

export function CaseAddDeadlineDialog({
    open,
    onOpenChange,
    processId,
    onCreated,
}: Props) {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<FormData>({ resolver: zodResolver(schema) });

    const { mutateAsync, isPending, error } = useMutation({
        mutationFn: (data: FormData) => createDeadline({ ...data, processId }),
        onSuccess: () => {
            reset();
            onOpenChange(false);
            onCreated();
            toast.success('Prazo adicionado');
        },
    });

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Adicionar prazo</DialogTitle>
                    <DialogDescription>
                        Registre um prazo fatal ou não fatal vinculado a este
                        processo.
                    </DialogDescription>
                </DialogHeader>

                <form
                    onSubmit={handleSubmit((d) => mutateAsync(d))}
                    className="flex flex-col gap-4"
                >
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="sm:col-span-2">
                            <label
                                htmlFor="dl-title"
                                className="mb-1.5 block text-xs font-medium text-foreground"
                            >
                                Título
                                <span className="ml-0.5 text-destructive">
                                    *
                                </span>
                            </label>
                            <input
                                id="dl-title"
                                type="text"
                                placeholder="Ex: Prazo para contestação"
                                disabled={isPending}
                                className={inputClass}
                                {...register('title')}
                            />
                            {errors.title && (
                                <p className="mt-1 text-xs text-destructive">
                                    {errors.title.message}
                                </p>
                            )}
                        </div>

                        <div>
                            <label
                                htmlFor="dl-type"
                                className="mb-1.5 block text-xs font-medium text-foreground"
                            >
                                Tipo
                                <span className="ml-0.5 text-destructive">
                                    *
                                </span>
                            </label>
                            <select
                                id="dl-type"
                                disabled={isPending}
                                defaultValue=""
                                className={inputClass}
                                {...register('type')}
                            >
                                <option value="" disabled>
                                    Selecione…
                                </option>
                                {DEADLINE_TYPES.map((dt) => (
                                    <option key={dt.value} value={dt.value}>
                                        {dt.label}
                                    </option>
                                ))}
                            </select>
                            {errors.type && (
                                <p className="mt-1 text-xs text-destructive">
                                    {errors.type.message}
                                </p>
                            )}
                        </div>

                        <div>
                            <label
                                htmlFor="dl-dueDate"
                                className="mb-1.5 block text-xs font-medium text-foreground"
                            >
                                Vencimento
                                <span className="ml-0.5 text-destructive">
                                    *
                                </span>
                            </label>
                            <input
                                id="dl-dueDate"
                                type="date"
                                disabled={isPending}
                                className={inputClass}
                                {...register('dueDate')}
                            />
                            {errors.dueDate && (
                                <p className="mt-1 text-xs text-destructive">
                                    {errors.dueDate.message}
                                </p>
                            )}
                        </div>

                        <div>
                            <label
                                htmlFor="dl-alertDays"
                                className="mb-1.5 block text-xs font-medium text-foreground"
                            >
                                Alertar (dias antes)
                            </label>
                            <input
                                id="dl-alertDays"
                                type="number"
                                min={1}
                                defaultValue={3}
                                disabled={isPending}
                                className={inputClass}
                                {...register('alertDays')}
                            />
                        </div>

                        <div className="sm:col-span-2">
                            <label
                                htmlFor="dl-description"
                                className="mb-1.5 block text-xs font-medium text-foreground"
                            >
                                Descrição
                            </label>
                            <textarea
                                id="dl-description"
                                rows={3}
                                placeholder="Detalhes adicionais sobre o prazo…"
                                disabled={isPending}
                                className={inputClass}
                                {...register('description')}
                            />
                        </div>
                    </div>

                    {error && (
                        <p className="text-sm text-destructive">
                            {error.message}
                        </p>
                    )}

                    <DialogFooter showCloseButton>
                        <Button type="submit" disabled={isPending}>
                            {isPending ? (
                                <>
                                    <Loader2 className="size-4 animate-spin" />{' '}
                                    Salvando…
                                </>
                            ) : (
                                'Adicionar prazo'
                            )}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
