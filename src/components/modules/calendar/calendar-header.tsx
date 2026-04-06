'use client';

import { ChevronLeft, ChevronRight, CalendarDays } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { CalendarView } from './calendar-types';

type Props = {
    currentDate: Date;
    view: CalendarView;
    onPrev: () => void;
    onNext: () => void;
    onToday: () => void;
    onViewChange: (view: CalendarView) => void;
};

const VIEW_LABELS: Record<CalendarView, string> = {
    month: 'Mês',
    week: 'Semana',
    day: 'Dia',
};

function formatHeader(date: Date, view: CalendarView): string {
    const locale = 'pt-BR';
    if (view === 'month') {
        return date.toLocaleDateString(locale, { month: 'long', year: 'numeric' });
    }
    if (view === 'week') {
        const start = new Date(date);
        const day = start.getDay();
        start.setDate(start.getDate() - day);
        const end = new Date(start);
        end.setDate(end.getDate() + 6);
        const sameMonth = start.getMonth() === end.getMonth();
        if (sameMonth) {
            return `${start.getDate()} – ${end.getDate()} de ${start.toLocaleDateString(locale, { month: 'long', year: 'numeric' })}`;
        }
        return `${start.toLocaleDateString(locale, { day: 'numeric', month: 'short' })} – ${end.toLocaleDateString(locale, { day: 'numeric', month: 'short', year: 'numeric' })}`;
    }
    return date.toLocaleDateString(locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}

export function CalendarHeader({ currentDate, view, onPrev, onNext, onToday, onViewChange }: Props) {
    return (
        <div className="flex items-center justify-between border-b border-border bg-card px-4 py-3">
            {/* Left: nav */}
            <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" onClick={onToday}>
                    Hoje
                </Button>
                <div className="flex items-center">
                    <Button variant="ghost" size="icon-sm" onClick={onPrev} aria-label="Anterior">
                        <ChevronLeft className="size-4" />
                    </Button>
                    <Button variant="ghost" size="icon-sm" onClick={onNext} aria-label="Próximo">
                        <ChevronRight className="size-4" />
                    </Button>
                </div>
                <h2 className="text-sm font-semibold capitalize text-foreground">
                    {formatHeader(currentDate, view)}
                </h2>
            </div>

            {/* Right: view switcher */}
            <div className="flex items-center gap-1 rounded-lg border border-border bg-muted/40 p-1">
                {(Object.keys(VIEW_LABELS) as CalendarView[]).map((v) => (
                    <button
                        key={v}
                        onClick={() => onViewChange(v)}
                        className={cn(
                            'rounded-md px-3 py-1 text-xs font-medium transition-colors',
                            view === v
                                ? 'bg-card text-foreground shadow-sm'
                                : 'text-muted-foreground hover:text-foreground',
                        )}
                    >
                        {VIEW_LABELS[v]}
                    </button>
                ))}
            </div>
        </div>
    );
}
