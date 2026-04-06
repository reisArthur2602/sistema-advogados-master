'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import type { NavItem } from './sidebar-nav-items';

type Props = {
    item: NavItem;
    collapsed?: boolean;
};

export function SidebarNavLink({ item, collapsed }: Props) {
    const pathname = usePathname();
    const isActive =
        item.href === '/dashboard'
            ? pathname === '/dashboard'
            : pathname.startsWith(item.href);

    return (
        <Link
            href={item.href}
            title={collapsed ? item.label : undefined}
            className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                'hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
                isActive
                    ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                    : 'text-sidebar-foreground',
                collapsed && 'justify-center px-2',
            )}
        >
            <item.icon className="size-4 shrink-0" />
            {!collapsed && <span>{item.label}</span>}
        </Link>
    );
}
