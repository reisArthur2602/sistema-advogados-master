'use server';

import { SESSION_COOKIE_VALUE } from '@/constants';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export const logout = async () => {
    const { delete: deleteCookie } = await cookies();

    deleteCookie(SESSION_COOKIE_VALUE);

    redirect('/auth');
};
