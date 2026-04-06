'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CasesNewDialog } from './cases-new-dialog';

export function CasesNewButton() {
    const [open, setOpen] = useState(false);

    return (
        <>
            <Button onClick={() => setOpen(true)}>
                <Plus className="size-4" />
                Novo processo
            </Button>

            <CasesNewDialog open={open} onOpenChange={setOpen} />
        </>
    );
}
