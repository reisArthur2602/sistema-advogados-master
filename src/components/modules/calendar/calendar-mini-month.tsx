'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { CalendarDeadline } from './calendar-types';

type Props = {
    focusDate: Date;
    deadlines: CalendarDeadline[];
    onDateSelect: (date: Date) => void;
    onMonthChange: (delta: -1 | 1) => void;
};

const WEEKDAYS = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];

function isSameDay(a: Date, b: Date) {
    return a.getFullYear() === b.getFullYear() &&
        a.getMonth() === b.getMonth() &&
        a.getDate() === b.getDate();
}

function getMonthGrid(date: Date): (Date | null)[] {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);

    const cells: (Date | null)[] = [];
    for (let i = 0; i < firstDay.getDay(); i++) cells.push(null);
    for (let d = 1; d <= lastDay.getDate(); d++) cells.push(new Date(year, month, d));
    while (cells.length % 7 !== 0) cells.push(null);
    return cells;
}

export function CalendarMiniMonth({ focusDate, deadlines, onDateSelect, onMonthChange }: Props) {
    const today = new Date();
    const grid = getMonthGrid(focusDate);

    const hasDeadline = (day: Date) =>
        deadlines.some((d) => isSameDay(new Date(d.dueDate), day));

    return (
        <div className="select-none p-3">
            {/* Month nav */}
            <div className="mb-2 flex items-center justify-between">
                <button
                    onClick={() => onMonthChange(-1)}
                    className="rounded p-0.5 text-muted-foreground hover:bg-muted hover:text-foreground"
                    aria-label="Mês anterior"
                >
                    <ChevronLeft className="size-3.5" />
                </button>
                <span className="text-xs font-semibold capitalize text-foreground">
                    {focusDate.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}
                </span>
                <button
                    onClick={() => onMonthChange(1)}
                    className="rounded p-0.5 text-muted-foreground hover:bg-muted hover:text-foreground"
                    aria-label="Próximo mês"
                >
                    <ChevronRight className="size-3.5" />
                </button>
            </div>

            {/* Weekday labels */}
            <div className="mb-1 grid grid-cols-7">
                {WEEKDAYS.map((w, i) => (
                    <span key={i} className="text-center text-[10px] font-medium text-muted-foreground">
                        {w}
                    </span>
                ))}
            </div>

            {/* Days grid */}
            <div className="grid grid-cols-7 gap-y-0.5">
                {grid.map((day, idx) => {
                    if (!day) return <span key={idx} />;

                    const isToday = isSameDay(day, today);
                    const isFocus = isSameDay(day, focusDate);
                    const hasDl = hasDeadline(day);

                    return (
                        <button
                            key={idx}
                            onClick={() => onDateSelect(day)}
                            className={cn(
                                'relative mx-auto flex size-6 items-center justify-center rounded-full text-[11px] transition-colors',
                                isFocus
                                    ? 'bg-primary text-primary-foreground font-semibold'
                                    : isToday
                                        ? 'bg-primary/10 text-primary font-semibold'
                                        : 'text-foreground hover:bg-muted',
                            )}
                        >
                            {day.getDate()}
                            {hasDl && !isFocus && (
                                <span className="absolute bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-primary" />
                            )}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
