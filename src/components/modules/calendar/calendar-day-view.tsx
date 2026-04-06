'use client';

import { cn } from '@/lib/utils';
import { CalendarEventChip } from './calendar-event-chip';
import type { CalendarDeadline } from './calendar-types';

type Props = {
    currentDate: Date;
    deadlines: CalendarDeadline[];
    onEventClick: (deadline: CalendarDeadline) => void;
};

function isSameDay(a: Date, b: Date) {
    return a.getFullYear() === b.getFullYear() &&
        a.getMonth() === b.getMonth() &&
        a.getDate() === b.getDate();
}

function isToday(date: Date) {
    return isSameDay(date, new Date());
}

export function CalendarDayView({ currentDate, deadlines, onEventClick }: Props) {
    const todayFlag = isToday(currentDate);
    const dayDeadlines = deadlines.filter((d) =>
        isSameDay(new Date(d.dueDate), currentDate),
    );

    const formatted = currentDate.toLocaleDateString('pt-BR', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });

    return (
        <div className="flex flex-1 flex-col overflow-hidden">
            {/* Day header */}
            <div
                className={cn(
                    'border-b border-border px-6 py-4',
                    todayFlag && 'bg-primary/5',
                )}
            >
                <p className="capitalize text-sm font-medium text-muted-foreground">{formatted}</p>
                {todayFlag && (
                    <span className="mt-1 inline-block rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                        Hoje
                    </span>
                )}
            </div>

            {/* Events */}
            <div className="flex flex-1 flex-col gap-2 overflow-y-auto p-6">
                {dayDeadlines.length === 0 ? (
                    <div className="flex flex-1 flex-col items-center justify-center text-center">
                        <p className="text-sm text-muted-foreground">
                            Nenhum prazo para este dia.
                        </p>
                    </div>
                ) : (
                    dayDeadlines.map((d) => (
                        <div key={d.id} className="max-w-lg">
                            <CalendarEventChip deadline={d} onClick={onEventClick} />
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
