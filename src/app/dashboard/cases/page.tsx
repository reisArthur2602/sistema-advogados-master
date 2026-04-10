import { Suspense } from 'react';
import { CasesContent } from '@/components/modules/cases/cases-content';
import { CasesContentSkeleton } from '@/components/modules/cases/cases-content-skeleton';
import { CasesNewFormLoader } from '@/components/modules/cases/cases-new-form-loader';
import { CasesNewButtonSkeleton } from '@/components/modules/cases/cases-new-button-skeleton';

export default function CasesPage() {
    return (
        <div className="flex flex-col gap-6">
            {/* Cabeçalho */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-semibold text-foreground">Processos</h1>
                    <p className="mt-0.5 text-sm text-muted-foreground">
                        Acompanhe e gerencie os processos do escritório
                    </p>
                </div>
                <Suspense fallback={<CasesNewButtonSkeleton />}>
                    <CasesNewFormLoader />
                </Suspense>
            </div>

            {/* Stats + Tabela */}
            <Suspense fallback={<CasesContentSkeleton />}>
                <CasesContent />
            </Suspense>
        </div>
    );
}
