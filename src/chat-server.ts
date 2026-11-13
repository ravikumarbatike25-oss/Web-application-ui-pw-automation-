// import { createServer } from "node:http";
// import { readFile } from "node:fs/promises";
// import { dirname, join } from "node:path";
// import { fileURLToPath } from "node:url";

// const dir = dirname(fileURLToPath(import.meta.url));
// const port = 3000;

// const server = createServer(async (_req, res) => {
//   const html = await readFile(join(dir, "chat.html"));
//   res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
//   res.end(html);
// });

// server.listen(port, () => {
//   console.log(`Chat page running at http://localhost:${port}`);
// });
