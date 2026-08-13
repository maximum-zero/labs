import { z } from 'zod';

export const createNoteSchema = z.object({
  title: z.string().min(1),
  content: z.string().min(1),
});

export const updateNoteSchema = createNoteSchema.partial().refine(
  (input) => input.title !== undefined || input.content !== undefined,
  {
    message: 'At least one field is required.',
  },
);

export type CreateNoteInput = z.infer<typeof createNoteSchema>;
export type UpdateNoteInput = z.infer<typeof updateNoteSchema>;
