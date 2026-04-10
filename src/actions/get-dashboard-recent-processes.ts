'use server';

import { prisma } from '@/infra/db/prisma';
import { getSession } from './get-session';
import { cache } from 'react';

export const getDashboardRecentProcesses = cache(async () => {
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
            status: true,
            court: true,
            updatedAt: true,
            client: { select: { name: true } },
        },
        orderBy: { updatedAt: 'desc' },
        take: 5,
    });

    return processes.map((p) => ({
        id: p.id,
        internalCode: p.internalCode,
        title: p.title,
        clientName: p.client.name,
        status: p.status,
        court: p.court,
        updatedAt: p.updatedAt.toISOString(),
    }));
});
