'use client';

import { Button } from '@/components/ui/button';
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { useLogin } from '@/hooks/auth/use-login';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import { useState } from 'react';

export function LoginForm() {
    const { register, onSubmit, errors, isPending } = useLogin();
    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className="flex flex-col justify-center bg-card px-8 py-12 sm:px-14 lg:px-20">
            <div className="mx-auto w-full max-w-sm space-y-10">
                <div className="space-y-2">
                    <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                        Bem-vindo de volta
                    </h2>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                        Entre com suas credenciais para acessar o sistema.
                    </p>
                </div>

                <form onSubmit={onSubmit} className="space-y-5">
                    <FieldGroup>
                        <Field>
                            <FieldLabel htmlFor="email">E-mail</FieldLabel>
                            <Input
                                id="email"
                                type="email"
                                autoComplete="email"
                                disabled={isPending}
                                placeholder="voce@escritorio.com.br"
                                aria-invalid={!!errors.email}
                                {...register('email')}
                            />
                            <FieldError errors={[errors.email]} />
                        </Field>

                        <Field>
                            <div className="flex items-center justify-between">
                                <FieldLabel htmlFor="password">Senha</FieldLabel>
                                <button
                                    type="button"
                                    className="text-xs text-primary hover:underline underline-offset-4 transition-colors"
                                >
                                    Esqueceu a senha?
                                </button>
                            </div>
                            <div className="relative">
                                <Input
                                    id="password"
                                    type={showPassword ? 'text' : 'password'}
                                    autoComplete="current-password"
                                    disabled={isPending}
                                    placeholder="••••••••"
                                    aria-invalid={!!errors.password}
                                    className="pr-11"
                                    {...register('password')}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword((v) => !v)}
                                    aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground/50 hover:text-muted-foreground transition-colors"
                                >
                                    {showPassword
                                        ? <EyeOff className="size-4" strokeWidth={1.5} />
                                        : <Eye className="size-4" strokeWidth={1.5} />
                                    }
                                </button>
                            </div>
                            <FieldError errors={[errors.password]} />
                        </Field>
                    </FieldGroup>

                    <Button
                        type="submit"
                        size="lg"
                        disabled={isPending}
                        className="w-full h-11 bg-gradient-to-br from-primary to-[oklch(0.535_0.077_196)] hover:opacity-90 transition-opacity text-primary-foreground font-medium rounded-lg"
                    >
                        {isPending ? <><Loader2 className="size-4 animate-spin" /> Entrando...</> : 'Entrar'}
                    </Button>
                </form>

                <p className="text-center text-xs text-muted-foreground/60">
                    Problemas de acesso? Fale com{' '}
                    <span className="text-muted-foreground font-medium">suporte@escritorio.com.br</span>
                </p>
            </div>
        </div>
    );
}
