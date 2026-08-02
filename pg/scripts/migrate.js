import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { pool } from "../db.js";

const migrationsDir = path.dirname(fileURLToPath(import.meta.url)) + "/../migrations";
const files = fs
  .readdirSync(migrationsDir)
  .filter((f) => f.endsWith(".sql"))
  .sort();

for (const file of files) {
  const sql = fs.readFileSync(path.join(migrationsDir, file), "utf8");
  await pool.query(sql);
  console.log(`Applied ${file}`);
}

await pool.end();
console.log("Migrations complete.");
