import Database from "better-sqlite3";
import path from "path";

const dbPath = path.join(process.cwd(), "dev.db");
const db = new Database(dbPath);

// ensure foreign keys enabled
db.pragma("foreign_keys = ON");

export default db;
