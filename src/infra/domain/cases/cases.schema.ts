import { z } from 'zod';

export const createCaseSchema = z.object({
    title: z.string().min(1, 'Título obrigatório'),
    internalCode: z.string().min(1, 'Código interno obrigatório'),
    cnjNumber: z.string().optional(),
    phase: z.enum([
        'Conhecimento',
        'Recursal',
        'Execucao',
        'Cautelar',
        'Extrajudicial',
    ]),
    subject: z.string().optional(),
    court: z.string().optional(),
    courtBranch: z.string().optional(),
    distributedAt: z.string().optional(),
    valueOfCause: z.string().optional(),
    notes: z.string().optional(),
    clientId: z.string().min(1, 'Cliente obrigatório'),
    responsibleId: z.string().min(1, 'Responsável obrigatório'),
});
