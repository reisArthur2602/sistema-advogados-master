'use server';

import { prisma } from '@/infra/db/prisma';
import { getSession } from './get-session';

export async function getProcess(id: string) {
    const session = await getSession();
    if (!session) return null;

    const user = await prisma.user.findUnique({
        where: { id: session.user.id },
        select: { role: true },
    });

    const isAdmin = user?.role === 'Socio';

    const process = await prisma.process.findUnique({
        where: {
            id,
            ...(isAdmin ? {} : { responsibleId: session.user.id }),
        },
        select: {
            id: true,
            internalCode: true,
            title: true,
            cnjNumber: true,
            phase: true,
            status: true,
            court: true,
            courtBranch: true,
            subject: true,
            distributedAt: true,
            valueOfCause: true,
            notes: true,
            client: { select: { name: true } },
            responsible: { select: { name: true } },
            parties: {
                select: {
                    name: true,
                    role: true,
                    cpfCnpj: true,
                    lawyer: true,
                },
            },
        },
    });

    return process;
}
