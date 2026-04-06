import { ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import { CasesPhaseBadge, type ProcessPhase } from '../cases/cases-phase-badge';
import {
    CasesStatusBadge,
    type ProcessStatus,
} from '../cases/cases-status-badge';

type Props = {
    title: string;
    internalCode: string;
    cnjNumber?: string | null;
    status: ProcessStatus;
    phase: ProcessPhase;
};

export function CaseDetailHeader({
    title,
    internalCode,
    cnjNumber,
    status,
    phase,
}: Props) {
    return (
        <div className="flex flex-col gap-3">
            <Link
                href="/dashboard/cases"
                className="inline-flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
                <ChevronLeft className="size-3.5" />
                Processos
            </Link>

            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                    <h1 className="text-xl font-semibold text-foreground">
                        {title}
                    </h1>
                    <p className="mt-0.5 font-mono text-xs text-muted-foreground">
                        {cnjNumber ?? internalCode}
                        {cnjNumber && (
                            <span className="ml-2 font-sans not-italic text-muted-foreground/60">
                                · {internalCode}
                            </span>
                        )}
                    </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                    <CasesPhaseBadge phase={phase} />
                    <CasesStatusBadge status={status} />
                </div>
            </div>
        </div>
    );
}
