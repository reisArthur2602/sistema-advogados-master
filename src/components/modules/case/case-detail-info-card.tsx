type InfoField = {
    label: string;
    value: React.ReactNode;
};

type Props = {
    title: string;
    fields: InfoField[];
};

export function CaseDetailInfoCard({ title, fields }: Props) {
    return (
        <div className="rounded-xl border border-border bg-card">
            <div className="border-b border-border px-4 py-3">
                <h2 className="text-sm font-medium text-foreground">{title}</h2>
            </div>
            <dl className="grid grid-cols-1 divide-y divide-border sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                {fields.map((field, i) => (
                    <div
                        key={i}
                        className="flex flex-col gap-0.5 px-4 py-3 [&:nth-child(n+3)]:border-t [&:nth-child(n+3)]:border-border"
                    >
                        <dt className="text-xs text-muted-foreground">{field.label}</dt>
                        <dd className="text-sm font-medium text-foreground">
                            {field.value ?? '—'}
                        </dd>
                    </div>
                ))}
            </dl>
        </div>
    );
}
