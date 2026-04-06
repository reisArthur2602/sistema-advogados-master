'use client';

import { UserPlus } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function MembersInviteButton() {
    return (
        <Button>
            <UserPlus className="size-4" />
            Convidar membro
        </Button>
    );
}
