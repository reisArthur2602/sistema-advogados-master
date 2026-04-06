'use client';

import { useState } from 'react';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function LoginForm() {
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setIsLoading(true);
        // TODO: integrar com API de autenticação
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setIsLoading(false);
    }

    return (
        <div className="flex flex-col justify-center bg-card px-8 py-12 sm:px-14 lg:px-20">
            <div className="mx-auto w-full max-w-sm space-y-10">
                {/* Header */}
                <div className="space-y-2">
                    <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                        Bem-vindo de volta
                    </h2>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                        Entre com suas credenciais para acessar o sistema.
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Email */}
                    <div className="space-y-2">
                        <label
                            htmlFor="email"
                            className="block text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground"
                        >
                            E-mail
                        </label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            required
                            disabled={isLoading}
                            placeholder="voce@escritorio.com.br"
                            className={cn(
                                'w-full rounded-lg bg-input px-4 py-3 text-sm text-foreground',
                                'placeholder:text-muted-foreground/50 outline-none',
                                'transition-all duration-200',
                                'focus:bg-background focus:ring-3 focus:ring-ring',
                                'disabled:cursor-not-allowed disabled:opacity-50',
                            )}
                        />
                    </div>

                    {/* Password */}
                    <div className="space-y-2">
                        <div className="flex items-center justify-between">
                            <label
                                htmlFor="password"
                                className="block text-xs font-medium uppercase tracking-[0.08em] text-muted-foreground"
                            >
                                Senha
                            </label>
                            <button
                                type="button"
                                className="text-xs text-primary hover:underline underline-offset-4 transition-colors"
                            >
                                Esqueceu a senha?
                            </button>
                        </div>
                        <div className="relative">
                            <input
                                id="password"
                                name="password"
                                type={showPassword ? 'text' : 'password'}
                                autoComplete="current-password"
                                required
                                disabled={isLoading}
                                placeholder="••••••••"
                                className={cn(
                                    'w-full rounded-lg bg-input px-4 py-3 pr-11 text-sm text-foreground',
                                    'placeholder:text-muted-foreground/50 outline-none',
                                    'transition-all duration-200',
                                    'focus:bg-background focus:ring-3 focus:ring-ring',
                                    'disabled:cursor-not-allowed disabled:opacity-50',
                                )}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword((v) => !v)}
                                aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground/50 hover:text-muted-foreground transition-colors"
                            >
                                {showPassword ? (
                                    <EyeOff className="size-4" strokeWidth={1.5} />
                                ) : (
                                    <Eye className="size-4" strokeWidth={1.5} />
                                )}
                            </button>
                        </div>
                    </div>

                    {/* Submit */}
                    <Button
                        type="submit"
                        size="lg"
                        disabled={isLoading}
                        className="w-full h-11 bg-gradient-to-br from-primary to-[oklch(0.535_0.077_196)] hover:opacity-90 transition-opacity text-primary-foreground font-medium rounded-lg"
                    >
                        {isLoading ? (
                            <>
                                <Loader2 className="size-4 animate-spin" />
                                Entrando...
                            </>
                        ) : (
                            'Entrar'
                        )}
                    </Button>
                </form>

                {/* Footer */}
                <p className="text-center text-xs text-muted-foreground/60">
                    Problemas de acesso? Fale com{' '}
                    <span className="text-muted-foreground font-medium">suporte@escritorio.com.br</span>
                </p>
            </div>
        </div>
    );
}
