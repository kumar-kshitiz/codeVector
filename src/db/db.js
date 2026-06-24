import 'dotenv/config';
import { neon } from '@neondatabase/serverless';

const database_url = process.env.DATABASE_URL;

export const sql = neon(
  database_url
);

async function getPgVersion() {
  const result = await sql`SELECT version()`;
  console.log(result[0]);
  console.log("Database is connected");
}

export default getPgVersion;