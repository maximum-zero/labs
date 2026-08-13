import { Body, Controller, Get, Post } from '@nestjs/common';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe';
import { NotesService } from './notes.service';
import { createNoteSchema, type CreateNoteInput } from './notes.schema';

@Controller('notes')
export class NotesController {
  constructor(private readonly notesService: NotesService) {}

  @Get()
  getNotes() {
    return this.notesService.findAll();
  }

  @Post()
  createNote(@Body(new ZodValidationPipe(createNoteSchema)) input: CreateNoteInput) {
    return this.notesService.create(input);
  }
}
