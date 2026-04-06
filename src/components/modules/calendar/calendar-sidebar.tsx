'use client';

import { CalendarMiniMonth } from './calendar-mini-month';
import type { CalendarDeadline } from './calendar-types';

type Props = {
    focusDate: Date;
    deadlines: CalendarDeadline[];
    onDateSelect: (date: Date) => void;
    onMonthChange: (delta: -1 | 1) => void;
};

const STATUS_LEGEND = [
    { label: 'Fatal – Pendente', color: 'bg-destructive/70' },
    { label: 'Fatal – Concluído', color: 'bg-green-600' },
    { label: 'Não Fatal – Pendente', color: 'bg-blue-500' },
    { label: 'Não Fatal – Concluído', color: 'bg-green-600' },
];

export function CalendarSidebar({ focusDate, deadlines, onDateSelect, onMonthChange }: Props) {
    return (
        <aside className="flex w-56 shrink-0 flex-col border-r border-border bg-sidebar">
            {/* Mini calendar */}
            <CalendarMiniMonth
                focusDate={focusDate}
                deadlines={deadlines}
                onDateSelect={onDateSelect}
                onMonthChange={onMonthChange}
            />

            {/* Divider */}
            <div className="mx-3 border-t border-border" />

            {/* Legend */}
            <div className="p-3">
                <p className="mb-2 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                    Legenda
                </p>
                <ul className="flex flex-col gap-1.5">
                    {STATUS_LEGEND.map((item) => (
                        <li key={item.label} className="flex items-center gap-2">
                            <span className={`size-2 shrink-0 rounded-full ${item.color}`} />
                            <span className="text-xs text-muted-foreground">{item.label}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </aside>
    );
}
