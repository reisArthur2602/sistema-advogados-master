'use server';

import { prisma } from '@/infra/db/prisma';
import { getSession } from './get-session';
import { cache } from 'react';

export const getDashboardKpis = cache(async () => {
    const session = await getSession();
    if (!session) return { processosAtivos: 0, prazosVencendo: 0, receitaMes: 0, tarefasPendentes: 0 };

    const user = await prisma.user.findUnique({
        where: { id: session.user.id },
        select: { role: true },
    });

    const isSocio = user?.role === 'Socio';
    const userId = session.user.id;

    const now = new Date();
    const in7days = new Date(now);
    in7days.setDate(in7days.getDate() + 7);

    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);

    const [processosAtivos, prazosVencendo, tarefasPendentes, pagamentos] = await Promise.all([
        prisma.process.count({
            where: {
                status: 'Ativo',
                ...(isSocio ? {} : { responsibleId: userId }),
            },
        }),
        prisma.deadline.count({
            where: {
                status: 'Pendente',
                dueDate: { gte: now, lte: in7days },
                ...(isSocio
                    ? {}
                    : {
                          OR: [
                              { assignedTo: userId },
                              { process: { responsibleId: userId } },
                          ],
                      }),
            },
        }),
        prisma.task.count({
            where: {
                status: { in: ['Aberta', 'EmAndamento'] },
                ...(isSocio ? {} : { assignedToId: userId }),
            },
        }),
        prisma.payment.findMany({
            where: {
                paidAt: { gte: startOfMonth, lte: endOfMonth },
            },
            select: { amount: true },
        }),
    ]);

    const receitaMes = pagamentos.reduce((sum, p) => sum + Number(p.amount), 0);

    return { processosAtivos, prazosVencendo, receitaMes, tarefasPendentes };
});
