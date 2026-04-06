'use client';

import { cn } from '@/lib/utils';
import { CalendarEventChip } from './calendar-event-chip';
import type { CalendarDeadline } from './calendar-types';

type Props = {
    currentDate: Date;
    deadlines: CalendarDeadline[];
    onEventClick: (deadline: CalendarDeadline) => void;
};

const WEEKDAYS_SHORT = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

function isSameDay(a: Date, b: Date) {
    return a.getFullYear() === b.getFullYear() &&
        a.getMonth() === b.getMonth() &&
        a.getDate() === b.getDate();
}

function isToday(date: Date) {
    return isSameDay(date, new Date());
}

function getWeekDays(date: Date): Date[] {
    const day = date.getDay();
    const sunday = new Date(date);
    sunday.setDate(date.getDate() - day);
    return Array.from({ length: 7 }, (_, i) => {
        const d = new Date(sunday);
        d.setDate(sunday.getDate() + i);
        return d;
    });
}

export function CalendarWeekView({ currentDate, deadlines, onEventClick }: Props) {
    const days = getWeekDays(currentDate);

    return (
        <div className="flex flex-1 flex-col overflow-hidden">
            {/* Day headers */}
            <div className="grid grid-cols-7 border-b border-border bg-muted/30">
                {days.map((day, idx) => {
                    const todayFlag = isToday(day);
                    return (
                        <div key={idx} className="flex flex-col items-center py-2 text-xs">
                            <span className="text-muted-foreground">{WEEKDAYS_SHORT[day.getDay()]}</span>
                            <span
                                className={cn(
                                    'mt-0.5 flex size-7 items-center justify-center rounded-full font-semibold',
                                    todayFlag
                                        ? 'bg-primary text-primary-foreground'
                                        : 'text-foreground',
                                )}
                            >
                                {day.getDate()}
                            </span>
                        </div>
                    );
                })}
            </div>

            {/* Events row (all-day style) */}
            <div className="flex flex-1 overflow-y-auto">
                <div className="grid flex-1 grid-cols-7 divide-x divide-border">
                    {days.map((day, idx) => {
                        const dayDeadlines = deadlines.filter((d) =>
                            isSameDay(new Date(d.dueDate), day),
                        );
                        return (
                            <div
                                key={idx}
                                className={cn(
                                    'flex flex-col gap-1 p-2',
                                    isToday(day) && 'bg-primary/5',
                                )}
                            >
                                {dayDeadlines.length === 0 && (
                                    <span className="text-xs text-muted-foreground/40 select-none">—</span>
                                )}
                                {dayDeadlines.map((d) => (
                                    <CalendarEventChip
                                        key={d.id}
                                        deadline={d}
                                        onClick={onEventClick}
                                    />
                                ))}
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
