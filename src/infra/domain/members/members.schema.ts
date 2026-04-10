import { z } from 'zod';

export const createMemberSchema = z.object({
    name: z.string().min(1, 'Nome obrigatório'),
    email: z.string().email('E-mail inválido'),
    password: z.string().min(8, 'Senha deve ter no mínimo 8 caracteres'),
    role: z.enum(['Socio', 'Advogado', 'Estagiario', 'Administrativo']),
    oabNumber: z.string().optional(),
});
