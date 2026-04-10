'use client';

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { logout } from '@/helpers/logout';
import { LogOut } from 'lucide-react';

type Props = {
    name: string;
    email: string;
    role: string;
};

export function TopbarUserMenu({ name, email, role }: Props) {
    const initials = name
        .split(' ')
        .slice(0, 2)
        .map((w) => w[0])
        .join('')
        .toUpperCase();

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <button
                    className="size-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-semibold text-primary select-none hover:bg-primary/30 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    aria-label="Menu do usuário"
                >
                    {initials}
                </button>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel className="flex flex-col gap-0.5 px-2 py-1.5">
                    <span className="text-sm font-medium text-foreground">{name}</span>
                    <span className="text-xs font-normal text-muted-foreground">{email}</span>
                    <span className="text-xs font-normal text-muted-foreground">{role}</span>
                </DropdownMenuLabel>

                <DropdownMenuSeparator />

                <DropdownMenuItem variant="destructive" onSelect={() => logout()}>
                    <LogOut />
                    Sair
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
