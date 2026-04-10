'use server';

import { prisma } from '@/infra/db/prisma';
import { getSession } from './get-session';
import { cache } from 'react';

export const getProcesses = cache(async () => {
    const session = await getSession();
    if (!session) return [];

    const user = await prisma.user.findUnique({
        where: { id: session.user.id },
        select: { role: true },
    });

    const isAdmin = user?.role === 'Socio';

    const processes = await prisma.process.findMany({
        where: isAdmin ? undefined : { responsibleId: session.user.id },
        select: {
            id: true,
            internalCode: true,
            title: true,
            cnjNumber: true,
            phase: true,
            status: true,
            court: true,
            distributedAt: true,
            client: { select: { name: true } },
            responsible: { select: { name: true } },
        },
        orderBy: { createdAt: 'desc' },
    });

    return processes;
});
