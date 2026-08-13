import { Inject, Injectable } from '@nestjs/common';
import { DRIZZLE_DB, type DrizzleDb } from '../db/db.provider';
import { notes, type NewNote } from '../db/schema';

@Injectable()
export class NotesService {
  constructor(@Inject(DRIZZLE_DB) private readonly db: DrizzleDb) {}

  findAll() {
    return this.db.select().from(notes);
  }

  async create(input: Pick<NewNote, 'title' | 'content'>) {
    const [note] = await this.db.insert(notes).values(input).returning();

    return note;
  }
}
