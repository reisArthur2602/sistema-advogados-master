export function DashboardKpiCardsSkeleton() {
    return (
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="rounded-xl border border-border bg-card p-4">
                    <div className="flex items-center justify-between">
                        <div className="h-3 w-24 animate-pulse rounded bg-muted" />
                        <div className="size-4 animate-pulse rounded bg-muted" />
                    </div>
                    <div className="mt-2 h-8 w-16 animate-pulse rounded bg-muted" />
                    <div className="mt-1.5 h-3 w-28 animate-pulse rounded bg-muted" />
                </div>
            ))}
        </div>
    );
}
