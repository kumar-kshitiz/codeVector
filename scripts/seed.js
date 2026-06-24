import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";
import { sql } from "../src/db/db.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function seed() {
  try {
    const createTableSql = await fs.readFile(
      path.join(__dirname, "../database/create_product.sql"),
      "utf8"
    );

    const seedSql = await fs.readFile(
      path.join(__dirname, "../database/seed.sql"),
      "utf8"
    );

    console.log("Creating table...");
    await sql.query(createTableSql);

    console.log("Seeding data...");
    await sql.query(seedSql);

    console.log("Database seeded successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Seed failed:", error);
    process.exit(1);
  }
}

seed();