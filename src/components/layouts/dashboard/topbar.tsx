import { Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function DashboardTopbar() {
    return (
        <header className="flex h-14 items-center justify-between border-b border-border bg-background px-6">
            {/* Breadcrumb placeholder — cada page pode customizar via slot futuro */}
            <div />

            <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" aria-label="Notificações">
                    <Bell className="size-4" />
                </Button>

                {/* Avatar placeholder */}
                <div className="size-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-semibold text-primary select-none">
                    U
                </div>
            </div>
        </header>
    );
}
