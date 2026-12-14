import 'dotenv/config';

import { neon, neonConfig} from '@neondatabase/serverless';
import { drizzle } from 'frizzle-orm/neon-http';

const sql = neon(process.env.DATABASE_URL);
const db = drizzle(sql);

export { db, sql };