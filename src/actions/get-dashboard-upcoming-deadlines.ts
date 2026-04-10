'use server';

import { prisma } from '@/infra/db/prisma';
import { getSession } from './get-session';
import { cache } from 'react';

export const getDashboardUpcomingDeadlines = cache(async () => {
    const session = await getSession();
    if (!session) return [];

    const user = await prisma.user.findUnique({
        where: { id: session.user.id },
        select: { role: true },
    });

    const isSocio = user?.role === 'Socio';

    const now = new Date();
    const in14days = new Date(now);
    in14days.setDate(in14days.getDate() + 14);

    const deadlines = await prisma.deadline.findMany({
        where: {
            status: 'Pendente',
            dueDate: { lte: in14days },
            ...(isSocio
                ? {}
                : {
                      OR: [
                          { assignedTo: session.user.id },
                          { process: { responsibleId: session.user.id } },
                      ],
                  }),
        },
        select: {
            id: true,
            title: true,
            type: true,
            dueDate: true,
            process: { select: { title: true, internalCode: true } },
        },
        orderBy: { dueDate: 'asc' },
        take: 5,
    });

    return deadlines.map((d) => ({
        id: d.id,
        title: d.title,
        type: d.type,
        dueDate: d.dueDate.toISOString(),
        processTitle: d.process.title,
        processCode: d.process.internalCode,
    }));
});
