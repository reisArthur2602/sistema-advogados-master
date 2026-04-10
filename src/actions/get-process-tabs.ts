'use server';

import { prisma } from '@/infra/db/prisma';
import { cache } from 'react';

export const getProcessMovements = cache(async (processId: string) => {
    return prisma.processMovement.findMany({
        where: { processId },
        select: {
            id: true,
            type: true,
            description: true,
            occurredAt: true,
            user: { select: { name: true } },
        },
        orderBy: { occurredAt: 'desc' },
    });
});

export const getProcessDeadlines = cache(async (processId: string) => {
    return prisma.deadline.findMany({
        where: { processId },
        select: {
            id: true,
            title: true,
            type: true,
            status: true,
            dueDate: true,
            alertDays: true,
            description: true,
            assignee: { select: { name: true } },
        },
        orderBy: { dueDate: 'asc' },
    });
});

export const getProcessParties = cache(async (processId: string) => {
    return prisma.processParty.findMany({
        where: { processId },
        select: {
            id: true,
            name: true,
            role: true,
            cpfCnpj: true,
            lawyer: true,
        },
        orderBy: { createdAt: 'asc' },
    });
});
