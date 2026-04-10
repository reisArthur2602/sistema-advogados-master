import { getSession } from '@/actions/get-session';
import { Button } from '@/components/ui/button';
import { Bell } from 'lucide-react';
import { TopbarUserMenu } from './topbar-user-menu';

export async function DashboardTopbar() {
    const session = await getSession();

    return (
        <header className="flex h-14 items-center justify-between border-b border-border bg-background px-6">
            <div />

            <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" aria-label="Notificações">
                    <Bell className="size-4" />
                </Button>

                {session && (
                    <TopbarUserMenu
                        name={session.user.name}
                        email={session.user.email}
                        role={session.user.role}
                    />
                )}
            </div>
        </header>
    );
}
