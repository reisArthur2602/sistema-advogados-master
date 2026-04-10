'use server';

import { MESSAGES, SESSION_COOKIE_VALUE } from '@/constants';
import { prisma } from '@/infra/db/prisma';
import { SignInRequest } from '@/infra/domain/auth/auth.types';
import { hash } from 'bcryptjs';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export const signIn = async ({ email, password }: SignInRequest) => {
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (!existingUser) throw new Error(MESSAGES.ERROR_SIGNIN);

    const isPasswordMatch = await hash(password, existingUser.passwordHash);

    if (!isPasswordMatch) throw new Error(MESSAGES.ERROR_SIGNIN);

    const { set: setCookie } = await cookies();

    setCookie(SESSION_COOKIE_VALUE, existingUser.id);

    redirect('/dashboard');
};
