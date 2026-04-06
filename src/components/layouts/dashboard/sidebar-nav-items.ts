import {
    Calendar1,
    FolderOpen,
    LayoutDashboard,
    ShieldCheck,
    type LucideIcon,
} from 'lucide-react';

export type NavItem = {
    label: string;
    href: string;
    icon: LucideIcon;
};

export const navItems: NavItem[] = [
    { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },

    { label: 'Processos', href: '/dashboard/cases', icon: FolderOpen },

    { label: 'Membros', href: '/dashboard/members', icon: ShieldCheck },
    { label: 'Agenda', href: '/dashboard/calendar', icon: Calendar1 },
];
