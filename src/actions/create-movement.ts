'use server';

import { prisma } from '@/infra/db/prisma';
import { z } from 'zod';
import { getSession } from './get-session';

const MOVEMENT_TYPES = [
    'Peticao',
    'Audiencia',
    'Despacho',
    'Sentenca',
    'Acordao',
    'Recurso',
    'Citacao',
    'Intimacao',
    'Outros',
] as const;

const schema = z.object({
    processId: z.string().min(1),
    type: z.enum(MOVEMENT_TYPES),
    description: z.string().min(1, 'Descrição obrigatória'),
    occurredAt: z.string().min(1, 'Data obrigatória'),
});

export type CreateMovementRequest = z.infer<typeof schema>;

export async function createMovement(data: CreateMovementRequest) {
    const session = await getSession();
    if (!session) throw new Error('Não autenticado.');

    const parsed = schema.parse(data);

    await prisma.processMovement.create({
        data: {
            processId: parsed.processId,
            type: parsed.type,
            description: parsed.description,
            occurredAt: new Date(parsed.occurredAt),
            registeredBy: session.user.id,
        },
    });
}
