'use client';

import { useState } from 'react';
import { CalendarHeader } from './calendar-header';
import { CalendarSidebar } from './calendar-sidebar';
import { CalendarMonthView } from './calendar-month-view';
import { CalendarWeekView } from './calendar-week-view';
import { CalendarDayView } from './calendar-day-view';
import { CalendarEventDetail } from './calendar-event-detail';
import type { CalendarDeadline, CalendarView } from './calendar-types';

type Props = {
    deadlines: CalendarDeadline[];
};

export function CalendarRoot({ deadlines }: Props) {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [view, setView] = useState<CalendarView>('month');
    const [selectedDeadline, setSelectedDeadline] = useState<CalendarDeadline | null>(null);

    function navigate(delta: number) {
        const next = new Date(currentDate);
        if (view === 'month') next.setMonth(next.getMonth() + delta);
        else if (view === 'week') next.setDate(next.getDate() + delta * 7);
        else next.setDate(next.getDate() + delta);
        setCurrentDate(next);
    }

    function handleMiniMonthChange(delta: -1 | 1) {
        const next = new Date(currentDate);
        next.setMonth(next.getMonth() + delta);
        setCurrentDate(next);
    }

    return (
        <div className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm">
            <CalendarHeader
                currentDate={currentDate}
                view={view}
                onPrev={() => navigate(-1)}
                onNext={() => navigate(1)}
                onToday={() => setCurrentDate(new Date())}
                onViewChange={setView}
            />

            <div className="flex flex-1 overflow-hidden">
                {/* Left sidebar */}
                <CalendarSidebar
                    focusDate={currentDate}
                    deadlines={deadlines}
                    onDateSelect={(d) => {
                        setCurrentDate(d);
                        if (view === 'month') setView('day');
                    }}
                    onMonthChange={handleMiniMonthChange}
                />

                {/* Main view */}
                <div className="flex flex-1 flex-col overflow-hidden">
                    {view === 'month' && (
                        <CalendarMonthView
                            currentDate={currentDate}
                            deadlines={deadlines}
                            onEventClick={setSelectedDeadline}
                        />
                    )}
                    {view === 'week' && (
                        <CalendarWeekView
                            currentDate={currentDate}
                            deadlines={deadlines}
                            onEventClick={setSelectedDeadline}
                        />
                    )}
                    {view === 'day' && (
                        <CalendarDayView
                            currentDate={currentDate}
                            deadlines={deadlines}
                            onEventClick={setSelectedDeadline}
                        />
                    )}
                </div>

                {/* Detail panel */}
                {selectedDeadline && (
                    <CalendarEventDetail
                        deadline={selectedDeadline}
                        onClose={() => setSelectedDeadline(null)}
                    />
                )}
            </div>
        </div>
    );
}
