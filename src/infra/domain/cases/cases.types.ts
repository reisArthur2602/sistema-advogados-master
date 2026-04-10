import { z } from 'zod';
import { createCaseSchema } from './cases.schema';

export type CreateCaseRequest = z.infer<typeof createCaseSchema>;
