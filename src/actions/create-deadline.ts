'use server';

import { prisma } from '@/infra/db/prisma';
import { z } from 'zod';
import { DeadlineType } from '../../generated/prisma/enums';
import { getSession } from './get-session';

const schema = z.object({
    processId: z.string().min(1),
    title: z.string().min(1, 'Título obrigatório'),
    type: z.enum(DeadlineType),
    dueDate: z.string().min(1, 'Vencimento obrigatório'),
    alertDays: z.coerce.number().int().min(1).default(3),
    assignedToId: z.string().optional(),
    description: z.string().optional(),
});

export type CreateDeadlineRequest = z.infer<typeof schema>;

export async function createDeadline(data: CreateDeadlineRequest) {
    const session = await getSession();
    if (!session) throw new Error('Não autenticado.');

    const parsed = schema.parse(data);

    await prisma.deadline.create({
        data: {
            processId: parsed.processId,
            title: parsed.title,
            type: parsed.type,
            dueDate: new Date(parsed.dueDate),
            alertDays: parsed.alertDays,
            assignedTo: parsed.assignedToId || null,
            description: parsed.description || null,
        },
    });
}
