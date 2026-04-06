import { Scale } from 'lucide-react';

export function AuthBrandPanel() {
    return (
        <div className="hidden lg:flex flex-col justify-between p-14 bg-gradient-to-br from-primary to-[oklch(0.535_0.077_196)] text-primary-foreground relative overflow-hidden">
            {/* Decorative circles */}
            <div className="absolute top-0 right-0 size-[480px] rounded-full bg-white/5 translate-x-1/3 -translate-y-1/3" />
            <div className="absolute bottom-0 left-0 size-80 rounded-full bg-white/5 -translate-x-1/3 translate-y-1/3" />

            {/* Logo */}
            <div className="relative z-10 flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
                    <Scale className="size-5" strokeWidth={1.5} />
                </div>
                <span className="text-lg font-semibold tracking-tight">JurisGestão</span>
            </div>

            {/* Main headline */}
            <div className="relative z-10 space-y-5">
                <p className="text-xs font-medium uppercase tracking-[0.12em] text-white/50">
                    Sistema de Gestão Jurídica
                </p>
                <h1 className="text-[2.75rem] font-semibold leading-[1.15] tracking-tight">
                    Seus processos.<br />
                    Sob controle.
                </h1>
                <p className="text-sm text-white/65 leading-relaxed max-w-[20rem]">
                    Gerencie processos, clientes e documentos com clareza e precisão, em um único ambiente.
                </p>
            </div>

            {/* Footer quote */}
            <div className="relative z-10 border-l-2 border-white/20 pl-5">
                <p className="text-sm text-white/55 italic leading-relaxed">
                    &ldquo;A organização é o alicerce de toda prática jurídica de excelência.&rdquo;
                </p>
            </div>
        </div>
    );
}
