import { createReadStream, existsSync, statSync } from "node:fs";
import type { IncomingMessage, ServerResponse } from "node:http";
import path from "node:path";

const contentTypeMap: Record<string, string> = {
  ".bmp": "image/bmp",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".json": "application/json",
  ".m4a": "audio/mp4",
  ".mkv": "video/x-matroska",
  ".mov": "video/quicktime",
  ".mp3": "audio/mpeg",
  ".mp4": "video/mp4",
  ".png": "image/png",
  ".wav": "audio/wav",
  ".webm": "video/webm",
  ".webp": "image/webp",
};

const getContentType = (filePath: string) => {
  return contentTypeMap[path.extname(filePath).toLowerCase()] ?? "application/octet-stream";
};

export const servePublicFile = ({
  req,
  res,
  publicDir,
}: {
  req: IncomingMessage;
  res: ServerResponse;
  publicDir: string;
}) => {
  const requestUrl = new URL(req.url ?? "/", "http://localhost");
  const relativePath = decodeURIComponent(requestUrl.pathname).replace(/^\/+/, "");
  const absolutePath = path.resolve(publicDir, relativePath);

  if (!absolutePath.startsWith(path.resolve(publicDir))) {
    return false;
  }

  if (!existsSync(absolutePath) || !statSync(absolutePath).isFile()) {
    return false;
  }

  const stat = statSync(absolutePath);
  const rangeHeader = req.headers.range;

  res.setHeader("Accept-Ranges", "bytes");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Content-Type", getContentType(absolutePath));

  if (!rangeHeader) {
    res.writeHead(200, {
      "Content-Length": stat.size,
    });
    createReadStream(absolutePath).pipe(res);
    return true;
  }

  const match = /bytes=(\d*)-(\d*)/.exec(rangeHeader);
  if (!match) {
    res.writeHead(416);
    res.end();
    return true;
  }

  const start = match[1] ? Number(match[1]) : 0;
  const end = match[2] ? Number(match[2]) : stat.size - 1;

  if (
    Number.isNaN(start) ||
    Number.isNaN(end) ||
    start < 0 ||
    end < start ||
    end >= stat.size
  ) {
    res.writeHead(416, {
      "Content-Range": `bytes */${stat.size}`,
    });
    res.end();
    return true;
  }

  res.writeHead(206, {
    "Content-Length": end - start + 1,
    "Content-Range": `bytes ${start}-${end}/${stat.size}`,
  });
  createReadStream(absolutePath, { start, end }).pipe(res);
  return true;
};
