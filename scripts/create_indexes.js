import { sql } from "../src/db/db.js";

async function createIndexes() {
  try {
    console.log("Creating idx_products_created_at_id...");
    await sql`
      CREATE INDEX IF NOT EXISTS idx_products_created_at_id 
      ON products(created_at DESC, id DESC);
    `;

    console.log("Creating idx_products_category_created_at_id...");
    await sql`
      CREATE INDEX IF NOT EXISTS idx_products_category_created_at_id 
      ON products(category, created_at DESC, id DESC);
    `;

    console.log("Indexes created successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Index creation failed:", error);
    process.exit(1);
  }
}

createIndexes();
