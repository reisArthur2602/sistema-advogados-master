import { CalendarRoot } from '@/components/modules/calendar/calendar-root';
import { getCalendarDeadlines } from '@/actions/get-calendar-deadlines';

export default async function CalendarPage() {
    const deadlines = await getCalendarDeadlines();

    return (
        <div className="flex h-[calc(100vh-3.5rem)] flex-col gap-4 ">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-semibold text-foreground">
                        Agenda
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Seus prazos e compromissos processuais
                    </p>
                </div>
            </div>

            <div className="min-h-0 flex-1">
                <CalendarRoot deadlines={deadlines} />
            </div>
        </div>
    );
}
