// Tiny static file server for local development. It has no dependencies.
// It serves the src/ folder. Run `npm start`, then open http://localhost:8000
// Use another port with: PORT=8123 npm start

import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(fileURLToPath(new URL("../src", import.meta.url)));
const PORT = Number(process.env.PORT) || 8000;

const CONTENT_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
};

/**
 * Maps a request URL to a path inside src/.
 * Returns null when the URL is malformed or points outside src/.
 */
function toFilePath(requestUrl) {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(requestUrl, "http://localhost").pathname);
  } catch {
    return null;
  }
  if (pathname.includes("\0")) return null;

  const filePath = resolve(ROOT, `.${pathname}`);
  const isInsideRoot = filePath === ROOT || filePath.startsWith(ROOT + sep);
  return isInsideRoot ? filePath : null;
}

/** Returns the file to send (index.html for folders), or null when there is none. */
async function findFile(filePath) {
  try {
    const info = await stat(filePath);
    if (info.isFile()) return filePath;
    if (!info.isDirectory()) return null;

    const indexPath = join(filePath, "index.html");
    return (await stat(indexPath)).isFile() ? indexPath : null;
  } catch {
    return null;
  }
}

function sendText(response, statusCode, text) {
  response.writeHead(statusCode, { "Content-Type": "text/plain; charset=utf-8" });
  response.end(text);
}

const server = createServer(async (request, response) => {
  if (request.method !== "GET" && request.method !== "HEAD") {
    sendText(response, 405, "Method not allowed");
    return;
  }

  const requestedPath = toFilePath(request.url ?? "/");
  const file = requestedPath ? await findFile(requestedPath) : null;
  if (!file) {
    sendText(response, 404, "Not found");
    return;
  }

  response.writeHead(200, {
    "Content-Type": CONTENT_TYPES[extname(file).toLowerCase()] ?? "application/octet-stream",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
  });
  if (request.method === "HEAD") {
    response.end();
    return;
  }
  createReadStream(file)
    .on("error", () => response.destroy())
    .pipe(response);
});

server.on("error", (error) => {
  const reason =
    error.code === "EADDRINUSE"
      ? `Port ${PORT} is already in use. Try another one, for example: PORT=8123 npm start`
      : error.message;
  console.error(`Could not start the server. ${reason}`);
  process.exit(1);
});

server.listen(PORT, () => {
  console.log(`Room Booker is running at http://localhost:${PORT} (press Ctrl+C to stop)`);
});
