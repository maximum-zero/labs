import { Inject, Injectable } from '@nestjs/common';
import { count, desc, eq, ilike, or } from 'drizzle-orm';
import { DRIZZLE_DB, type DrizzleDb } from '../db/db.provider';
import { notes } from '../db/schema';
import type { CreateNoteInput, ListNotesQuery, UpdateNoteInput } from './notes.schema';

@Injectable()
export class NotesService {
  constructor(@Inject(DRIZZLE_DB) private readonly db: DrizzleDb) {}

  async findAll(query: ListNotesQuery) {
    const offset = (query.page - 1) * query.limit;
    const searchCondition = query.q
      ? or(ilike(notes.title, `%${query.q}%`), ilike(notes.content, `%${query.q}%`))
      : undefined;

    const [items, [{ total }]] = await Promise.all([
      this.db
        .select()
        .from(notes)
        .where(searchCondition)
        .orderBy(desc(notes.id))
        .limit(query.limit)
        .offset(offset),
      this.db.select({ total: count() }).from(notes).where(searchCondition),
    ]);

    return {
      items,
      meta: {
        page: query.page,
        limit: query.limit,
        q: query.q,
        total,
        totalPages: Math.ceil(total / query.limit),
      },
    };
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
