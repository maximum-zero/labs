import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { drizzleDbProvider } from './db.provider';

@Module({
  imports: [ConfigModule],
  providers: [drizzleDbProvider],
  exports: [drizzleDbProvider],
})
export class DbModule {}
