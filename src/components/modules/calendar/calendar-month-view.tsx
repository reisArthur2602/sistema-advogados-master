'use client';

import { cn } from '@/lib/utils';
import { CalendarEventChip } from './calendar-event-chip';
import type { CalendarDeadline } from './calendar-types';

type Props = {
    currentDate: Date;
    deadlines: CalendarDeadline[];
    onEventClick: (deadline: CalendarDeadline) => void;
};

const WEEKDAYS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
const MAX_VISIBLE = 3;

function isSameDay(a: Date, b: Date) {
    return a.getFullYear() === b.getFullYear() &&
        a.getMonth() === b.getMonth() &&
        a.getDate() === b.getDate();
}

function isToday(date: Date) {
    return isSameDay(date, new Date());
}

function getMonthGrid(date: Date): Date[] {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);

    const days: Date[] = [];

    // pad start
    const startPad = firstDay.getDay();
    for (let i = startPad - 1; i >= 0; i--) {
        days.push(new Date(year, month, -i));
    }

    // current month
    for (let d = 1; d <= lastDay.getDate(); d++) {
        days.push(new Date(year, month, d));
    }

    // pad end to complete 6 rows (42 cells)
    const endPad = 42 - days.length;
    for (let i = 1; i <= endPad; i++) {
        days.push(new Date(year, month + 1, i));
    }

    return days;
}

function deadlinesForDay(day: Date, deadlines: CalendarDeadline[]) {
    return deadlines.filter((d) => isSameDay(new Date(d.dueDate), day));
}

export function CalendarMonthView({ currentDate, deadlines, onEventClick }: Props) {
    const grid = getMonthGrid(currentDate);
    const currentMonth = currentDate.getMonth();

    return (
        <div className="flex flex-1 flex-col overflow-hidden">
            {/* Weekday headers */}
            <div className="grid grid-cols-7 border-b border-border bg-muted/30">
                {WEEKDAYS.map((wd) => (
                    <div key={wd} className="py-2 text-center text-xs font-medium text-muted-foreground">
                        {wd}
                    </div>
                ))}
            </div>

            {/* Grid */}
            <div className="grid flex-1 grid-cols-7 grid-rows-6 overflow-hidden">
                {grid.map((day, idx) => {
                    const isCurrentMonth = day.getMonth() === currentMonth;
                    const todayFlag = isToday(day);
                    const dayDeadlines = deadlinesForDay(day, deadlines);
                    const visible = dayDeadlines.slice(0, MAX_VISIBLE);
                    const overflow = dayDeadlines.length - MAX_VISIBLE;

                    return (
                        <div
                            key={idx}
                            className={cn(
                                'relative flex flex-col gap-0.5 border-b border-r border-border p-1.5 overflow-hidden',
                                !isCurrentMonth && 'bg-muted/20',
                            )}
                        >
                            {/* Day number */}
                            <div className="mb-0.5 flex items-center justify-center">
                                <span
                                    className={cn(
                                        'flex size-6 items-center justify-center rounded-full text-xs font-medium',
                                        todayFlag
                                            ? 'bg-primary text-primary-foreground'
                                            : isCurrentMonth
                                                ? 'text-foreground'
                                                : 'text-muted-foreground/50',
                                    )}
                                >
                                    {day.getDate()}
                                </span>
                            </div>

                            {/* Events */}
                            {visible.map((d) => (
                                <CalendarEventChip
                                    key={d.id}
                                    deadline={d}
                                    onClick={onEventClick}
                                    compact
                                />
                            ))}

                            {overflow > 0 && (
                                <span className="pl-1 text-xs text-muted-foreground">
                                    +{overflow} mais
                                </span>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
