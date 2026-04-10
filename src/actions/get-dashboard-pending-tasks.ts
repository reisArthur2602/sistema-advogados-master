'use server';

import { prisma } from '@/infra/db/prisma';
import { getSession } from './get-session';
import { cache } from 'react';

export const getDashboardPendingTasks = cache(async () => {
    const session = await getSession();
    if (!session) return [];

    const user = await prisma.user.findUnique({
        where: { id: session.user.id },
        select: { role: true },
    });

    const isSocio = user?.role === 'Socio';

    const tasks = await prisma.task.findMany({
        where: {
            status: { in: ['Aberta', 'EmAndamento'] },
            ...(isSocio ? {} : { assignedToId: session.user.id }),
        },
        select: {
            id: true,
            title: true,
            priority: true,
            dueDate: true,
            assignedTo: { select: { name: true } },
            process: { select: { title: true } },
        },
        orderBy: [{ priority: 'desc' }, { dueDate: 'asc' }],
        take: 5,
    });

    return tasks.map((t) => ({
        id: t.id,
        title: t.title,
        priority: t.priority,
        dueDate: t.dueDate?.toISOString() ?? null,
        assigneeName: t.assignedTo?.name ?? null,
        processTitle: t.process?.title ?? null,
    }));
});
