'use server';

import { prisma } from '@/infra/db/prisma';
import { CreateMemberRequest } from '@/infra/domain/members/members.types';
import bcrypt from 'bcryptjs';

export const createMember = async ({ name, email, password, role, oabNumber }: CreateMemberRequest) => {
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) throw new Error('Já existe um membro com este e-mail');

    const passwordHash = await bcrypt.hash(password, 10);

    await prisma.user.create({
        data: {
            name,
            email,
            passwordHash,
            role,
            oabNumber: oabNumber || null,
        },
    });
};
