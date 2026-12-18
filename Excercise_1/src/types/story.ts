import { z } from 'zod';
export const StorySchema = z.object({ _id: z.string(), title: z.string(), detail: z.string(), createdAt: z.string().datetime() });
export type Story = z.infer<typeof StorySchema>;
export interface StoryProps { story: Story }
