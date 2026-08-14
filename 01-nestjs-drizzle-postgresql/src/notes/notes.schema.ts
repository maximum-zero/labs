import { z } from 'zod';

export const createNoteSchema = z.object({
  title: z.string().min(1),
  content: z.string().min(1),
});

export const listNotesQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  q: z.string().trim().min(1).optional(),
});

export const updateNoteSchema = createNoteSchema.partial().refine(
  (input) => input.title !== undefined || input.content !== undefined,
  {
    message: 'At least one field is required.',
  },
);

export type CreateNoteInput = z.infer<typeof createNoteSchema>;
export type ListNotesQuery = z.infer<typeof listNotesQuerySchema>;
export type UpdateNoteInput = z.infer<typeof updateNoteSchema>;
