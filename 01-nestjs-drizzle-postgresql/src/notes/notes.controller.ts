import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  NotFoundException,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ERROR_CODE } from '../common/errors/error-code';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe';
import { NotesService } from './notes.service';
import {
  createNoteSchema,
  listNotesQuerySchema,
  updateNoteSchema,
  type CreateNoteInput,
  type ListNotesQuery,
  type UpdateNoteInput,
} from './notes.schema';

@Controller('notes')
export class NotesController {
  constructor(private readonly notesService: NotesService) {}

  @Get()
  getNotes(@Query(new ZodValidationPipe(listNotesQuerySchema)) query: ListNotesQuery) {
    return this.notesService.findAll(query);
  }

  @Get(':id')
  async getNote(@Param('id', ParseIntPipe) id: number) {
    const note = await this.notesService.findOne(id);

    if (!note) {
      this.throwNoteNotFound();
    }

    return note;
  }

  @Post()
  createNote(@Body(new ZodValidationPipe(createNoteSchema)) input: CreateNoteInput) {
    return this.notesService.create(input);
  }

  @Patch(':id')
  async updateNote(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ZodValidationPipe(updateNoteSchema)) input: UpdateNoteInput,
  ) {
    const note = await this.notesService.update(id, input);

    if (!note) {
      this.throwNoteNotFound();
    }

    return note;
  }

  @Delete(':id')
  @HttpCode(204)
  async deleteNote(@Param('id', ParseIntPipe) id: number) {
    const note = await this.notesService.delete(id);

    if (!note) {
      this.throwNoteNotFound();
    }
  }

  private throwNoteNotFound(): never {
    throw new NotFoundException({
      code: ERROR_CODE.NOTE_NOT_FOUND,
      message: '노트를 찾을 수 없습니다.',
    });
  }
}
