'use client';

import { Button } from '@/components/ui/button';
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { useCreateCase } from '@/hooks/cases/use-create-case';
import { cn } from '@/lib/utils';
import { Loader2, Plus } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';

const PHASES = [
    { value: 'Conhecimento', label: 'Conhecimento' },
    { value: 'Recursal', label: 'Recursal' },
    { value: 'Execucao', label: 'Execução' },
    { value: 'Cautelar', label: 'Cautelar' },
    { value: 'Extrajudicial', label: 'Extrajudicial' },
] as const;

type Client = { id: string; name: string };
type Member = { id: string; name: string };

type Props = {
    clients: Client[];
    members: Member[];
};

const selectClass = cn(
    'h-11 w-full min-w-0 rounded-lg border-0 bg-input px-4 py-3 text-sm text-foreground transition-all outline-none focus-visible:bg-background focus-visible:ring-3 focus-visible:ring-ring disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:ring-3 aria-invalid:ring-destructive/20 aria-invalid:bg-destructive/5'
);

export function CasesNewForm({ clients, members }: Props) {
    const [open, setOpen] = useState(false);

    const { register, onSubmit, errors, isPending, error } = useCreateCase(() => {
        setOpen(false);
        toast.success('Processo cadastrado com sucesso');
    });

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button>
                    <Plus className="size-4" />
                    Novo processo
                </Button>
            </DialogTrigger>

            <DialogContent className="sm:max-w-lg">
                <DialogHeader>
                    <DialogTitle>Novo processo</DialogTitle>
                    <DialogDescription>
                        Preencha os dados para cadastrar um novo processo no escritório.
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={onSubmit} className="space-y-5 py-1">
                    <FieldGroup>
                        <Field className="sm:col-span-2">
                            <FieldLabel htmlFor="title">Título do processo</FieldLabel>
                            <Input
                                id="title"
                                type="text"
                                disabled={isPending}
                                placeholder="Ex: Rescisão Contratual c/c Danos Morais"
                                aria-invalid={!!errors.title}
                                {...register('title')}
                            />
                            <FieldError errors={[errors.title]} />
                        </Field>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <Field>
                                <FieldLabel htmlFor="internalCode">Código interno</FieldLabel>
                                <Input
                                    id="internalCode"
                                    type="text"
                                    disabled={isPending}
                                    placeholder="Ex: JG-2024-001"
                                    aria-invalid={!!errors.internalCode}
                                    {...register('internalCode')}
                                />
                                <FieldError errors={[errors.internalCode]} />
                            </Field>

                            <Field>
                                <FieldLabel htmlFor="phase">Fase</FieldLabel>
                                <select
                                    id="phase"
                                    disabled={isPending}
                                    aria-invalid={!!errors.phase}
                                    defaultValue=""
                                    {...register('phase')}
                                    className={selectClass}
                                >
                                    <option value="" disabled hidden>Selecione…</option>
                                    {PHASES.map((p) => (
                                        <option key={p.value} value={p.value}>{p.label}</option>
                                    ))}
                                </select>
                                <FieldError errors={[errors.phase]} />
                            </Field>

                            <Field>
                                <FieldLabel htmlFor="clientId">Cliente</FieldLabel>
                                <select
                                    id="clientId"
                                    disabled={isPending}
                                    aria-invalid={!!errors.clientId}
                                    defaultValue=""
                                    {...register('clientId')}
                                    className={selectClass}
                                >
                                    <option value="" disabled hidden>Selecione…</option>
                                    {clients.map((c) => (
                                        <option key={c.id} value={c.id}>{c.name}</option>
                                    ))}
                                </select>
                                <FieldError errors={[errors.clientId]} />
                            </Field>

                            <Field>
                                <FieldLabel htmlFor="responsibleId">Responsável</FieldLabel>
                                <select
                                    id="responsibleId"
                                    disabled={isPending}
                                    aria-invalid={!!errors.responsibleId}
                                    defaultValue=""
                                    {...register('responsibleId')}
                                    className={selectClass}
                                >
                                    <option value="" disabled hidden>Selecione…</option>
                                    {members.map((m) => (
                                        <option key={m.id} value={m.id}>{m.name}</option>
                                    ))}
                                </select>
                                <FieldError errors={[errors.responsibleId]} />
                            </Field>

                            <Field>
                                <FieldLabel htmlFor="cnjNumber">Número CNJ (opcional)</FieldLabel>
                                <Input
                                    id="cnjNumber"
                                    type="text"
                                    disabled={isPending}
                                    placeholder="0000000-00.0000.0.00.0000"
                                    aria-invalid={!!errors.cnjNumber}
                                    {...register('cnjNumber')}
                                />
                                <FieldError errors={[errors.cnjNumber]} />
                            </Field>

                            <Field>
                                <FieldLabel htmlFor="court">Tribunal (opcional)</FieldLabel>
                                <Input
                                    id="court"
                                    type="text"
                                    disabled={isPending}
                                    placeholder="Ex: TJSP, TRT2, STJ"
                                    aria-invalid={!!errors.court}
                                    {...register('court')}
                                />
                                <FieldError errors={[errors.court]} />
                            </Field>

                            <Field>
                                <FieldLabel htmlFor="courtBranch">Vara / Câmara (opcional)</FieldLabel>
                                <Input
                                    id="courtBranch"
                                    type="text"
                                    disabled={isPending}
                                    placeholder="Ex: 3ª Vara Cível"
                                    aria-invalid={!!errors.courtBranch}
                                    {...register('courtBranch')}
                                />
                                <FieldError errors={[errors.courtBranch]} />
                            </Field>

                            <Field>
                                <FieldLabel htmlFor="distributedAt">Data de distribuição (opcional)</FieldLabel>
                                <Input
                                    id="distributedAt"
                                    type="date"
                                    disabled={isPending}
                                    aria-invalid={!!errors.distributedAt}
                                    {...register('distributedAt')}
                                />
                                <FieldError errors={[errors.distributedAt]} />
                            </Field>
                        </div>
                    </FieldGroup>

                    {error && (
                        <p role="alert" className="text-sm font-normal text-destructive">
                            {error.message}
                        </p>
                    )}

                    <DialogFooter showCloseButton>
                        <Button type="submit" disabled={isPending}>
                            {isPending ? (
                                <><Loader2 className="size-4 animate-spin" /> Salvando...</>
                            ) : (
                                'Criar processo'
                            )}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
