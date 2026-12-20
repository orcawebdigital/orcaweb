import "server-only";
import { randomBytes } from "node:crypto";
import { readJson, updateJson } from "@/lib/data-dir";
import { database, initDatabase } from "@/lib/db";

/**
 * Client logos managed from /admin, stored in <DATA_DIR>/clients.json, with uploaded logo
 * files in <DATA_DIR>/logos/ (served by /api/client-logo/<file>).
 * Until a client is added the list is empty and the home page section stays hidden.
 */
export type Client = {
  id: string;
  name: string;
  logo: string; // an uploaded file name inside logos/, or a /public path
  url: string; // "" = logo is not clickable; "/…" = a page on this site; else https://…
  visible: boolean;
  order: number;
  createdAt: string;
};

const LIST = "clients.json";


export const MAX_LOGO_BYTES = 1.5 * 1024 * 1024;
export const LOGO_FILE_RE = /^[a-f0-9]{24}\.(png|jpg|webp|svg|avif|gif)$/;

const sorted = (list: Client[]) => list.sort((a, b) => a.order - b.order);

export async function readClients(): Promise<Client[]> {
  const raw = await readJson<Client[]>(LIST);
  return Array.isArray(raw) ? sorted(raw) : [];
}

export function mutateClients<T>(fn: (list: Client[]) => Promise<T> | T): Promise<T> {
  return updateJson<Client[], T>(LIST, () => [], async (list) => {
    if (!Array.isArray(list)) list = [];
    const result = await fn(list);
    sorted(list).forEach((c, i) => (c.order = i));
    return result;
  });
}

export const newId = () => randomBytes(12).toString("hex");

/* ── logo files ── */

const sniff = (b: Buffer): string | null => {
  if (b.length > 8 && b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "png";
  if (b.length > 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "jpg";
  if (b.length > 12 && b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP") return "webp";
  if (b.length > 12 && b.toString("ascii", 4, 8) === "ftyp" && /avi[fs]/.test(b.toString("ascii", 8, 12))) return "avif";
  if (b.length > 6 && /^GIF8[79]a/.test(b.toString("ascii", 0, 6))) return "gif";
  const head = b.toString("utf8", 0, Math.min(b.length, 4096)).replace(/^﻿/, "").trimStart();
  if (/^(<\?xml[^>]*>\s*)?(<!--[\s\S]*?-->\s*)*(<!DOCTYPE svg[^>]*>\s*)?<svg[\s>]/i.test(head)) return "svg";
  return null;
};

/** SVG may carry scripts. Refuse anything active; files are also served with a sandbox CSP. */
const unsafeSvg = (text: string) =>
  /<script|<foreignObject|\bon[a-z]+\s*=|javascript:|<iframe|<embed|<object|xlink:href\s*=\s*["']?\s*(?!#)|href\s*=\s*["']?\s*(?!#)[a-z]+:/i.test(text);

export async function saveLogo(file: File): Promise<{ ok: true; name: string } | { ok: false; error: string }> {
  if (!file || typeof file.arrayBuffer !== "function" || file.size === 0) return { ok: false, error: "Please choose a logo image." };
  if (file.size > MAX_LOGO_BYTES) return { ok: false, error: "Logo is too large (max 1.5 MB)." };
  const buf = Buffer.from(await file.arrayBuffer());
  const ext = sniff(buf);
  if (!ext) return { ok: false, error: "Use a PNG, JPG, WEBP, AVIF, GIF or SVG image." };
  if (ext === "svg" && unsafeSvg(buf.toString("utf8"))) return { ok: false, error: "This SVG contains scripts or links and can't be used. Export it as PNG instead." };
  const name = `${newId()}.${ext}`;
  await initDatabase();
  await database().execute("INSERT INTO orca_client_logos (name, body) VALUES (?, ?)", [name, buf]);
  return { ok: true, name };
}

export async function deleteLogo(name: string) {
  if (!LOGO_FILE_RE.test(name)) return;
  await initDatabase();
  await database().execute("DELETE FROM orca_client_logos WHERE name = ?", [name]);
}
