import { Body, Controller, Get, Post } from '@nestjs/common';
import { NotesService } from './notes.service';

type CreateNoteBody = {
  title: string;
  content: string;
};

@Controller('notes')
export class NotesController {
  constructor(private readonly notesService: NotesService) {}

  @Get()
  getNotes() {
    return this.notesService.findAll();
  }

  @Post()
  createNote(@Body() body: CreateNoteBody) {
    return this.notesService.create({
      title: body.title,
      content: body.content,
    });
  }
}
