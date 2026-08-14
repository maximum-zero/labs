import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { validateEnv } from './config/env';
import { DbModule } from './db/db.module';
import { HealthModule } from './health/health.module';
import { NotesModule } from './notes/notes.module';

@Module({
  imports: [ConfigModule.forRoot({ validate: validateEnv }), DbModule, HealthModule, NotesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
