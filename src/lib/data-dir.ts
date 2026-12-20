import "server-only";
import type { RowDataPacket } from "mysql2/promise";
import { database, initDatabase } from "./db";

/** Existing storage API backed by MySQL instead of local JSON files. */
export async function readJson<T>(file: string): Promise<T | undefined> {
  if (process.env.NEXT_PHASE === "phase-production-build" && !process.env.DB_HOST) return undefined;
  await initDatabase();
  const [rows] = await database().execute<RowDataPacket[]>("SELECT payload FROM orca_store WHERE name = ?", [file]);
  return rows.length ? JSON.parse(rows[0].payload) as T : undefined;
}

export async function updateJson<T, R>(file: string, fallback: () => T, fn: (data: T) => Promise<R> | R): Promise<R> {
  await initDatabase();
  const conn = await database().getConnection();
  try {
    await conn.beginTransaction();
    await conn.execute("INSERT INTO orca_store (name, payload) VALUES (?, ?) ON DUPLICATE KEY UPDATE name = name", [file, JSON.stringify(fallback())]);
    const [rows] = await conn.execute<RowDataPacket[]>("SELECT payload FROM orca_store WHERE name = ? FOR UPDATE", [file]);
    const data = JSON.parse(rows[0].payload) as T;
    const result = await fn(data);
    await conn.execute("UPDATE orca_store SET payload = ? WHERE name = ?", [JSON.stringify(data), file]);
    await conn.commit();
    return result;
  } catch (err) {
    await conn.rollback();
    throw err;
  } finally { conn.release(); }
}
