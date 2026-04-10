export function CasesContentSkeleton() {
    return (
        <>
            {/* Stats cards skeleton */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="rounded-xl border border-border bg-card p-4">
                        <div className="flex items-center justify-between">
                            <div className="h-3 w-28 animate-pulse rounded bg-muted" />
                            <div className="size-4 animate-pulse rounded bg-muted" />
                        </div>
                        <div className="mt-2 h-8 w-12 animate-pulse rounded bg-muted" />
                    </div>
                ))}
            </div>

            {/* Table skeleton */}
            <div className="overflow-hidden rounded-xl border border-border bg-card">
                <div className="border-b border-border bg-muted/40 px-4 py-3">
                    <div className="h-3.5 w-48 animate-pulse rounded bg-muted" />
                </div>
                <div className="divide-y divide-border">
                    {Array.from({ length: 6 }).map((_, i) => (
                        <div key={i} className="flex items-center gap-4 px-4 py-3.5">
                            <div className="flex-1 space-y-1.5">
                                <div className="h-3.5 w-2/3 animate-pulse rounded bg-muted" />
                                <div className="h-3 w-1/3 animate-pulse rounded bg-muted" />
                            </div>
                            <div className="h-5 w-16 animate-pulse rounded-md bg-muted" />
                            <div className="h-5 w-14 animate-pulse rounded-md bg-muted" />
                            <div className="hidden h-3 w-24 animate-pulse rounded bg-muted md:block" />
                            <div className="hidden h-3 w-24 animate-pulse rounded bg-muted lg:block" />
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}
