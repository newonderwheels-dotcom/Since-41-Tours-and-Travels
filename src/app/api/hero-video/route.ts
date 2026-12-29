import { NextRequest } from "next/server";
import fs from "node:fs";
import path from "node:path";
import { Readable } from "node:stream";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const HOME_DIR = path.join(process.cwd(), "home");

/**
 * Resolves the single hero video directly from the project's `home/` folder
 * without copying or duplicating the media asset.
 */
function resolveHeroVideoPath(): string | null {
  if (!fs.existsSync(HOME_DIR)) {
    return null;
  }

  const entries = fs.readdirSync(HOME_DIR, { withFileTypes: true });
  const preferred = entries.find(
    (entry) =>
      entry.isFile() &&
      /^(15127\.mp4|.*\.mp4)$/i.test(entry.name) &&
      entry.name.toLowerCase() === "15127.mp4"
  );
  if (preferred) {
    return path.join(HOME_DIR, preferred.name);
  }

  const fallbackVideo = entries.find(
    (entry) => entry.isFile() && /\.(mp4|webm|mov)$/i.test(entry.name)
  );
  return fallbackVideo ? path.join(HOME_DIR, fallbackVideo.name) : null;
}

function getContentType(filePath: string): string {
  const ext = path.extname(filePath).toLowerCase();
  if (ext === ".webm") return "video/webm";
  if (ext === ".mov") return "video/quicktime";
  return "video/mp4";
}

function buildHeaders(
  contentType: string,
  contentLength: number,
  extra: Record<string, string> = {}
): Headers {
  return new Headers({
    "Content-Type": contentType,
    "Content-Length": String(contentLength),
    "Accept-Ranges": "bytes",
    "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
    "X-Content-Type-Options": "nosniff",
    ...extra,
  });
}

export async function HEAD() {
  const videoPath = resolveHeroVideoPath();
  if (!videoPath) {
    return new Response("Hero video not found in home directory.", { status: 404 });
  }

  const stat = fs.statSync(videoPath);
  return new Response(null, {
    status: 200,
    headers: buildHeaders(getContentType(videoPath), stat.size),
  });
}

export async function GET(request: NextRequest) {
  const videoPath = resolveHeroVideoPath();
  if (!videoPath) {
    return new Response("Hero video not found in home directory.", { status: 404 });
  }

  const stat = fs.statSync(videoPath);
  const fileSize = stat.size;
  const contentType = getContentType(videoPath);
  const rangeHeader = request.headers.get("range");

  if (rangeHeader) {
    const match = /bytes=(\d*)-(\d*)/.exec(rangeHeader);
    if (!match) {
      return new Response("Invalid Range header", {
        status: 416,
        headers: { "Content-Range": `bytes */${fileSize}` },
      });
    }

    const start = match[1] ? Number.parseInt(match[1], 10) : 0;
    const requestedEnd = match[2]
      ? Number.parseInt(match[2], 10)
      : Math.min(start + 1024 * 1024 - 1, fileSize - 1);
    const end = Math.min(requestedEnd, fileSize - 1);

    if (Number.isNaN(start) || Number.isNaN(end) || start >= fileSize || end < start) {
      return new Response("Requested range not satisfiable", {
        status: 416,
        headers: { "Content-Range": `bytes */${fileSize}` },
      });
    }

    const chunkSize = end - start + 1;
    const stream = fs.createReadStream(videoPath, { start, end });
    const webStream = Readable.toWeb(stream) as ReadableStream<Uint8Array>;

    return new Response(webStream, {
      status: 206,
      headers: buildHeaders(contentType, chunkSize, {
        "Content-Range": `bytes ${start}-${end}/${fileSize}`,
      }),
    });
  }

  const stream = fs.createReadStream(videoPath);
  const webStream = Readable.toWeb(stream) as ReadableStream<Uint8Array>;

  return new Response(webStream, {
    status: 200,
    headers: buildHeaders(contentType, fileSize),
  });
}
