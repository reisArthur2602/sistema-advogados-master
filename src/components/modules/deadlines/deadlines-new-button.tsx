'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DeadlinesNewDialog } from './deadlines-new-dialog';

export function DeadlinesNewButton() {
    const [open, setOpen] = useState(false);

    return (
        <>
            <Button onClick={() => setOpen(true)}>
                <Plus className="size-4" />
                Novo prazo
            </Button>

            <DeadlinesNewDialog open={open} onOpenChange={setOpen} />
        </>
    );
}
