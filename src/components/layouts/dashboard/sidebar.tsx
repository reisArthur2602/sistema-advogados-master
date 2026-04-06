'use client';

import { Scale } from 'lucide-react';
import { navItems } from './sidebar-nav-items';
import { SidebarNavLink } from './sidebar-nav-link';

export function DashboardSidebar() {
    return (
        <aside className="flex h-screen w-60 shrink-0 flex-col border-r border-sidebar-border bg-sidebar">
            {/* Logo */}
            <div className="flex h-14 items-center gap-2 border-b border-sidebar-border px-4">
                <Scale className="size-5 text-sidebar-primary" />
                <span className="text-sm font-semibold text-sidebar-foreground">
                    JurisGest
                </span>
            </div>

            {/* Nav */}
            <nav className="flex flex-1 flex-col gap-1 overflow-y-auto p-3">
                {navItems.map((item) => (
                    <SidebarNavLink key={item.href} item={item} />
                ))}
            </nav>
        </aside>
    );
}
