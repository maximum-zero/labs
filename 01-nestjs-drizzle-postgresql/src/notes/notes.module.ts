import { Module } from '@nestjs/common';
import { DbModule } from '../db/db.module';
import { NotesController } from './notes.controller';
import { NotesService } from './notes.service';

@Module({
  imports: [DbModule],
  controllers: [NotesController],
  providers: [NotesService],
})
export class NotesModule {}
