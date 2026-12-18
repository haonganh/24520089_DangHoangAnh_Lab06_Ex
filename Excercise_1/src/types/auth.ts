import { z } from 'zod';
export const CredentialSchema = z.object({ email: z.email(), password: z.string().min(8) });
export const RegistrationSchema = CredentialSchema.extend({ username: z.string().trim().min(2).max(40) });
export type Credentials = z.infer<typeof CredentialSchema>;
export type Registration = z.infer<typeof RegistrationSchema>;
