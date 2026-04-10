export function CaseDetailContentSkeleton() {
    return (
        <>
            {/* Header skeleton */}
            <div className="flex flex-col gap-3">
                <div className="h-3 w-20 animate-pulse rounded bg-muted" />
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div className="space-y-1.5">
                        <div className="h-6 w-72 animate-pulse rounded bg-muted" />
                        <div className="h-3 w-40 animate-pulse rounded bg-muted" />
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="h-5 w-20 animate-pulse rounded-md bg-muted" />
                        <div className="h-5 w-16 animate-pulse rounded-md bg-muted" />
                    </div>
                </div>
            </div>

            {/* Info cards skeleton */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                <div className="rounded-xl border border-border bg-card lg:col-span-2">
                    <div className="border-b border-border px-4 py-3">
                        <div className="h-3.5 w-32 animate-pulse rounded bg-muted" />
                    </div>
                    <div className="grid grid-cols-1 divide-y divide-border sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                        {Array.from({ length: 8 }).map((_, i) => (
                            <div
                                key={i}
                                className="flex flex-col gap-1.5 px-4 py-3 [&:nth-child(n+3)]:border-t [&:nth-child(n+3)]:border-border"
                            >
                                <div className="h-3 w-24 animate-pulse rounded bg-muted" />
                                <div className="h-3.5 w-40 animate-pulse rounded bg-muted" />
                            </div>
                        ))}
                    </div>
                </div>

                <div className="rounded-xl border border-border bg-card">
                    <div className="border-b border-border px-4 py-3">
                        <div className="h-3.5 w-20 animate-pulse rounded bg-muted" />
                    </div>
                    <div className="divide-y divide-border">
                        {Array.from({ length: 2 }).map((_, i) => (
                            <div key={i} className="flex flex-col gap-1.5 px-4 py-3">
                                <div className="h-3 w-24 animate-pulse rounded bg-muted" />
                                <div className="h-3.5 w-36 animate-pulse rounded bg-muted" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}
