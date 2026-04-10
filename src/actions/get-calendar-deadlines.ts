'use server';

import { prisma } from '@/infra/db/prisma';
import { getSession } from './get-session';
import { cache } from 'react';
import type { CalendarDeadline } from '@/components/modules/calendar/calendar-types';

export const getCalendarDeadlines = cache(async (): Promise<CalendarDeadline[]> => {
    const session = await getSession();
    if (!session) return [];

    const user = await prisma.user.findUnique({
        where: { id: session.user.id },
        select: { role: true },
    });

    const isSocio = user?.role === 'Socio';

    const deadlines = await prisma.deadline.findMany({
        where: isSocio
            ? undefined
            : {
                  OR: [
                      { assignedTo: session.user.id },
                      { process: { responsibleId: session.user.id } },
                  ],
              },
        select: {
            id: true,
            title: true,
            type: true,
            status: true,
            dueDate: true,
            description: true,
            alertDays: true,
            process: {
                select: {
                    title: true,
                    internalCode: true,
                },
            },
        },
        orderBy: { dueDate: 'asc' },
    });

    return deadlines.map((d) => ({
        id: d.id,
        title: d.title,
        type: d.type,
        status: d.status,
        dueDate: d.dueDate.toISOString(),
        description: d.description,
        alertDays: d.alertDays,
        processTitle: d.process.title,
        processCode: d.process.internalCode,
    }));
});
