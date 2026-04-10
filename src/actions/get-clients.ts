'use server';

import { prisma } from '@/infra/db/prisma';
import { cache } from 'react';

export const getClients = cache(async () => {
    const clients = await prisma.client.findMany({
        where: { isActive: true },
        select: {
            id: true,
            name: true,
            type: true,
        },
        orderBy: { name: 'asc' },
    });

    return clients;
});
