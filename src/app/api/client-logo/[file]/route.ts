import type { RowDataPacket } from "mysql2/promise";
import { database, initDatabase } from "@/lib/db";
import { LOGO_FILE_RE } from "@/lib/clients/clients-store";

const TYPES: Record<string, string> = {
  png: "image/png",
  jpg: "image/jpeg",
  webp: "image/webp",
  avif: "image/avif",
  gif: "image/gif",
  svg: "image/svg+xml",
};

/** Serves uploaded client logos. File names are random and never reused, so cache forever. */
export async function GET(_req: Request, ctx: RouteContext<"/api/client-logo/[file]">) {
  const { file } = await ctx.params;
  if (!LOGO_FILE_RE.test(file)) return new Response("Not found", { status: 404 });
  try {
    await initDatabase();
    const [rows] = await database().execute<RowDataPacket[]>("SELECT body FROM orca_client_logos WHERE name = ?", [file]);
    if (!rows.length) return new Response("Not found", { status: 404 });
    const body = rows[0].body as Buffer;
    return new Response(new Uint8Array(body), {
      headers: {
        "Content-Type": TYPES[file.split(".").pop()!],
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
        // opened directly, an image can never run script or load anything
        "Content-Security-Policy": "default-src 'none'; img-src 'self' data:; style-src 'unsafe-inline'; sandbox",
      },
    });
  } catch {
    return new Response("Unavailable", { status: 503 });
  }
}
