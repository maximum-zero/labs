import { ConfigService } from '@nestjs/config';
import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';

export const DRIZZLE_DB = Symbol('DRIZZLE_DB');

export type DrizzleDb = ReturnType<typeof createDrizzleDb>;

export const drizzleDbProvider = {
  provide: DRIZZLE_DB,
  inject: [ConfigService],
  useFactory: (configService: ConfigService) => {
    const databaseUrl = configService.getOrThrow<string>('DATABASE_URL');

    return createDrizzleDb(databaseUrl);
  },
};

function createDrizzleDb(databaseUrl: string) {
  const client = postgres(databaseUrl);

  return drizzle(client, { schema });
}
