import { Inject, Injectable } from '@nestjs/common';
import { eq } from 'drizzle-orm';
import { DRIZZLE_DB, type DrizzleDb } from '../db/db.provider';
import { notes } from '../db/schema';
import type { CreateNoteInput, UpdateNoteInput } from './notes.schema';

@Injectable()
export class NotesService {
  constructor(@Inject(DRIZZLE_DB) private readonly db: DrizzleDb) {}

  findAll() {
    return this.db.select().from(notes);
  }

  async findOne(id: number) {
    const [note] = await this.db.select().from(notes).where(eq(notes.id, id));

    return note;
  }

  async create(input: CreateNoteInput) {
    const [note] = await this.db.insert(notes).values(input).returning();

    return note;
  }

  async update(id: number, input: UpdateNoteInput) {
    const [note] = await this.db
      .update(notes)
      .set({ ...input, updatedAt: new Date() })
      .where(eq(notes.id, id))
      .returning();

    return note;
  }

  async delete(id: number) {
    const [note] = await this.db.delete(notes).where(eq(notes.id, id)).returning();

    return note;
  }
}
