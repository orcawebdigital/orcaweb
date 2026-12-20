import "server-only";
import mysql, { type Pool } from "mysql2/promise";

let pool: Pool | undefined;
let initialized: Promise<void> | undefined;
export function database(): Pool {
  if (!pool) {
    for (const key of ["DB_HOST", "DB_NAME", "DB_USER", "DB_PASSWORD"]) {
      if (!process.env[key]) throw new Error(`Missing ${key}`);
    }
    pool = mysql.createPool({ host: process.env.DB_HOST, port: Number(process.env.DB_PORT || 3306), database: process.env.DB_NAME, user: process.env.DB_USER, password: process.env.DB_PASSWORD, connectionLimit: 5, waitForConnections: true, ssl: process.env.DB_SSL === "true" ? { rejectUnauthorized: true } : undefined });
  }
  return pool;
}
export function initDatabase(): Promise<void> {
  if (!initialized) initialized = (async () => {
    const db = database();
    await db.query(`CREATE TABLE IF NOT EXISTS orca_store (name VARCHAR(64) PRIMARY KEY, payload LONGTEXT NOT NULL) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`);
    await db.query(`CREATE TABLE IF NOT EXISTS orca_client_logos (name VARCHAR(64) PRIMARY KEY, body MEDIUMBLOB NOT NULL) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`);
  })().catch(err => { initialized = undefined; throw err; });
  return initialized;
}
