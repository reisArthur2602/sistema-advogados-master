import { z } from 'zod';
import { createMemberSchema } from './members.schema';

export type CreateMemberRequest = z.infer<typeof createMemberSchema>;
