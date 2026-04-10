'use server';

import { prisma } from '@/infra/db/prisma';
import { cache } from 'react';

export const getMembers = cache(async () => {
    const members = await prisma.user.findMany({
        select: {
            id: true,
            name: true,
            email: true,
            role: true,
            oabNumber: true,
            isActive: true,
            createdAt: true,
        },
        orderBy: { createdAt: 'asc' },
    });

    return members;
});
