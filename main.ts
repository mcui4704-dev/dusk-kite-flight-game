// Dusk Kite - entry point.
// The game itself is a dependency-free Canvas 2D single file at
// game/index.html (no build step, no external assets, works offline).
// This entry serves it locally for convenience:
//   npx tsx main.ts   (or compile with tsc)  ->  http://localhost:8080
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const port = Number(process.env.PORT ?? 8080);

createServer(async (_req, res) => {
  try {
    const html = await readFile(join(here, "game", "index.html"));
    res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
    res.end(html);
  } catch {
    res.writeHead(500).end("game/index.html not found");
  }
}).listen(port, () => console.log(`Dusk Kite at http://localhost:${port}`));
