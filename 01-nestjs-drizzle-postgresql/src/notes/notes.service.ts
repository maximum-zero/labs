import { Inject, Injectable } from '@nestjs/common';
import { DRIZZLE_DB, type DrizzleDb } from '../db/db.provider';
import { notes } from '../db/schema';
import type { CreateNoteInput } from './notes.schema';

@Injectable()
export class NotesService {
  constructor(@Inject(DRIZZLE_DB) private readonly db: DrizzleDb) {}

  findAll() {
    return this.db.select().from(notes);
  }

  async create(input: CreateNoteInput) {
    const [note] = await this.db.insert(notes).values(input).returning();

    return note;
  }
}
