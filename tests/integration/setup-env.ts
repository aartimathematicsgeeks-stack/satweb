/* Loads .env.test before any server module reads process.env. TEST_DATABASE_URL overrides the DB. */
import { config } from 'dotenv';
import path from 'node:path';

config({ path: path.join(__dirname, '..', '..', '.env.test'), override: true, quiet: true });
if (process.env.TEST_DATABASE_URL) {
  process.env.DATABASE_URL = process.env.TEST_DATABASE_URL;
  process.env.DIRECT_DATABASE_URL = process.env.TEST_DATABASE_URL;
}
