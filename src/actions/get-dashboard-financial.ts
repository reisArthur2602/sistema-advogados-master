'use server';

import { prisma } from '@/infra/db/prisma';
import { cache } from 'react';

export const getDashboardFinancial = cache(async () => {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);

    const [pagamentos, honorariosPendentes, despesasMes, inadimplentes] = await Promise.all([
        prisma.payment.findMany({
            where: { paidAt: { gte: startOfMonth, lte: endOfMonth } },
            select: { amount: true },
        }),
        prisma.fee.findMany({
            where: { paymentStatus: 'Pendente' },
            select: { amount: true },
        }),
        prisma.expense.findMany({
            where: { createdAt: { gte: startOfMonth, lte: endOfMonth } },
            select: { amount: true },
        }),
        prisma.fee.findMany({
            where: { paymentStatus: 'Inadimplente' },
            select: { amount: true },
        }),
    ]);

    return {
        receitaMes: pagamentos.reduce((sum, p) => sum + Number(p.amount), 0),
        honorariosPendentes: honorariosPendentes.reduce((sum, f) => sum + Number(f.amount), 0),
        despesasMes: despesasMes.reduce((sum, e) => sum + Number(e.amount), 0),
        inadimplentes: inadimplentes.reduce((sum, f) => sum + Number(f.amount), 0),
    };
});
