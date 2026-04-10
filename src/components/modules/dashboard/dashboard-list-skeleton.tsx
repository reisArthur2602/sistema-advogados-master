import { cn } from '@/lib/utils';

type Props = {
    title: string;
    icon: React.ElementType;
    rows?: number;
    hasRightLink?: boolean;
};

export function DashboardListSkeleton({ title, icon: Icon, rows = 4, hasRightLink = true }: Props) {
    return (
        <div className="flex flex-col rounded-xl border border-border bg-card">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
                <div className="flex items-center gap-2">
                    <Icon className="size-4 text-muted-foreground" />
                    <span className="text-sm font-semibold text-foreground">{title}</span>
                </div>
                {hasRightLink && (
                    <div className="h-3 w-16 animate-pulse rounded bg-muted" />
                )}
            </div>

            {/* Rows */}
            <ul className="divide-y divide-border">
                {Array.from({ length: rows }).map((_, i) => (
                    <li key={i} className="flex items-center gap-3 px-4 py-3">
                        <div className={cn('size-8 shrink-0 animate-pulse rounded-lg bg-muted')} />
                        <div className="flex-1 space-y-1.5">
                            <div className="h-3.5 w-3/4 animate-pulse rounded bg-muted" />
                            <div className="h-3 w-1/2 animate-pulse rounded bg-muted" />
                        </div>
                        <div className="h-3 w-10 animate-pulse rounded bg-muted" />
                    </li>
                ))}
            </ul>
        </div>
    );
}
