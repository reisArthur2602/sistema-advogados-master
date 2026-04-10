'use server';

import { SESSION_COOKIE_VALUE } from '@/constants';
import { prisma } from '@/infra/db/prisma';
import { cookies } from 'next/headers';
import { cache } from 'react';

export const getSession = cache(async () => {
    const { get: getCookie } = await cookies();
    const userId = getCookie(SESSION_COOKIE_VALUE)?.value;

    if (!userId) return null;

    const user = await prisma.user.findUnique({
        where: { id: userId },
        select: {
            id: true,
            email: true,
            name: true,
            role: true,
        },
    });

    if (!user) return null;

    return { user };
});
