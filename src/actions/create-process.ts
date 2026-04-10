'use server';

import { prisma } from '@/infra/db/prisma';
import { createCaseSchema } from '@/infra/domain/cases/cases.schema';
import { CreateCaseRequest } from '@/infra/domain/cases/cases.types';

export async function createProcess(data: CreateCaseRequest) {
    const parsed = createCaseSchema.parse(data);

    const existing = await prisma.process.findFirst({
        where: {
            OR: [
                { internalCode: parsed.internalCode },
                ...(parsed.cnjNumber ? [{ cnjNumber: parsed.cnjNumber }] : []),
            ],
        },
        select: { id: true, internalCode: true, cnjNumber: true },
    });

    if (existing) {
        if (existing.internalCode === parsed.internalCode) {
            throw new Error('Já existe um processo com este código interno.');
        }
        throw new Error('Já existe um processo com este número CNJ.');
    }

    await prisma.process.create({
        data: {
            title: parsed.title,
            internalCode: parsed.internalCode,
            cnjNumber: parsed.cnjNumber || null,
            phase: parsed.phase,
            subject: parsed.subject || null,
            court: parsed.court || null,
            courtBranch: parsed.courtBranch || null,
            distributedAt: parsed.distributedAt ? new Date(parsed.distributedAt) : null,
            valueOfCause: parsed.valueOfCause ? parseFloat(parsed.valueOfCause) : null,
            notes: parsed.notes || null,
            clientId: parsed.clientId,
            responsibleId: parsed.responsibleId,
        },
    });
}
