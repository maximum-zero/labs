import { BadRequestException, Body, Controller, Get, Post } from '@nestjs/common';
import { NotesService } from './notes.service';
import { createNoteSchema } from './notes.schema';
import { ZodError } from 'zod';

@Controller('notes')
export class NotesController {
  constructor(private readonly notesService: NotesService) {}

  @Get()
  getNotes() {
    return this.notesService.findAll();
  }

  @Post()
  createNote(@Body() body: unknown) {
    try {
      const input = createNoteSchema.parse(body);

      return this.notesService.create(input);
    } catch (error) {
      if (error instanceof ZodError) {
        throw new BadRequestException(error.issues);
      }

      throw error;
    }
  }
}
