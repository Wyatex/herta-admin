import { Database } from "bun:sqlite";
import { drizzle } from "drizzle-orm/bun-sqlite";

import * as schema from "./schema/index.ts";

const dbPath = process.env["DATABASE_PATH"] ?? "./src/db.sqlite";

const sqlite = new Database(dbPath);

sqlite.exec("PRAGMA journal_mode = WAL");

export const db = drizzle(sqlite, { schema });
