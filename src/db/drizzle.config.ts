import { defineConfig } from 'drizzle-kit';
import * as dotenv from 'dotenv';

dotenv.config();

const connectionString = process.env['DATABASE_URL'];

if (!connectionString) throw new Error('DATABASE_URL must be set to the Supabase Postgres connection string.');

export default defineConfig({
  schema: './src/db/schema.ts',
  out: './drizzle',
  dialect: 'postgresql',
  schemaFilter: ['public'],
  dbCredentials: {
    url: connectionString,
  },
  verbose: true,
});
