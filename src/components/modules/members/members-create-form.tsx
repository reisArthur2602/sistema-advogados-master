'use client';

import { Button } from '@/components/ui/button';
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { useCreateMember } from '@/hooks/members/use-create-member';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogClose,
} from '@/components/ui/dialog';
import { useState } from 'react';
import { UserPlus } from 'lucide-react';

const ROLES = [
    { value: 'Socio', label: 'Sócio' },
    { value: 'Advogado', label: 'Advogado' },
    { value: 'Estagiario', label: 'Estagiário' },
    { value: 'Administrativo', label: 'Administrativo' },
] as const;

export function MembersCreateForm() {
    const [open, setOpen] = useState(false);

    const { register, onSubmit, errors, isPending, error, role } = useCreateMember(() => {
        setOpen(false);
        toast.success('Membro adicionado com sucesso');
    });

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button>
                    <UserPlus className="size-4" />
                    Adicionar membro
                </Button>
            </DialogTrigger>

            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Adicionar membro</DialogTitle>
                    <DialogDescription>
                        Preencha os dados para criar um novo acesso ao escritório.
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={onSubmit} className="space-y-5 py-1">
                    <FieldGroup>
                        <Field>
                            <FieldLabel htmlFor="name">Nome completo</FieldLabel>
                            <Input
                                id="name"
                                type="text"
                                autoComplete="name"
                                disabled={isPending}
                                placeholder="Ex: Rodrigo Mendes"
                                aria-invalid={!!errors.name}
                                {...register('name')}
                            />
                            <FieldError errors={[errors.name]} />
                        </Field>

                        <Field>
                            <FieldLabel htmlFor="email">E-mail</FieldLabel>
                            <Input
                                id="email"
                                type="email"
                                autoComplete="email"
                                disabled={isPending}
                                placeholder="membro@escritorio.com.br"
                                aria-invalid={!!errors.email}
                                {...register('email')}
                            />
                            <FieldError errors={[errors.email]} />
                        </Field>

                        <Field>
                            <FieldLabel htmlFor="password">Senha</FieldLabel>
                            <Input
                                id="password"
                                type="password"
                                autoComplete="new-password"
                                disabled={isPending}
                                placeholder="Mínimo 8 caracteres"
                                aria-invalid={!!errors.password}
                                {...register('password')}
                            />
                            <FieldError errors={[errors.password]} />
                        </Field>

                        <Field>
                            <FieldLabel htmlFor="role">Cargo</FieldLabel>
                            <select
                                id="role"
                                disabled={isPending}
                                aria-invalid={!!errors.role}
                                {...register('role')}
                                className={cn(
                                    'h-11 w-full min-w-0 rounded-lg border-0 bg-input px-4 py-3 text-sm text-foreground transition-all outline-none focus-visible:bg-background focus-visible:ring-3 focus-visible:ring-ring disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:ring-3 aria-invalid:ring-destructive/20 aria-invalid:bg-destructive/5',
                                    !role && 'text-muted-foreground/50'
                                )}
                            >
                                <option value="" disabled hidden>Selecione um cargo</option>
                                {ROLES.map((r) => (
                                    <option key={r.value} value={r.value}>{r.label}</option>
                                ))}
                            </select>
                            <FieldError errors={[errors.role]} />
                        </Field>

                        <Field>
                            <FieldLabel htmlFor="oabNumber">OAB (opcional)</FieldLabel>
                            <Input
                                id="oabNumber"
                                type="text"
                                disabled={isPending}
                                placeholder="Ex: SP 123.456"
                                aria-invalid={!!errors.oabNumber}
                                {...register('oabNumber')}
                            />
                            <FieldError errors={[errors.oabNumber]} />
                        </Field>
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
                                'Adicionar membro'
                            )}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
