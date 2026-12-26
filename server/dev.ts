// Local stand-in for Vercel: serves every api/*.ts file's POST handler on http://localhost:3001.
// Vite proxies /api to it (vite.config.ts), so the browser code is the same locally and deployed.
import { createServer } from "node:http";

const PORT = 3001;

createServer(async (req, res) => {
  try {
    const name = (req.url ?? "").split("?")[0].replace(/^\/api\//, "").replace(/[^a-z0-9-_]/gi, "");
    const mod = await import(`../api/${name}.ts`).catch(() => null);
    const handler = mod?.[req.method ?? "GET"];
    if (!handler) {
      res.writeHead(404).end(JSON.stringify({ error: `No ${req.method} handler in api/${name}.ts` }));
      return;
    }
    const chunks: Buffer[] = [];
    for await (const chunk of req) chunks.push(chunk as Buffer);
    const body = chunks.length ? Buffer.concat(chunks) : undefined;
    const request = new Request(`http://localhost${req.url}`, {
      method: req.method,
      headers: req.headers as Record<string, string>,
      body: req.method === "GET" || req.method === "HEAD" ? undefined : body,
    });
    const response: Response = await handler(request);
    res.writeHead(response.status, Object.fromEntries(response.headers));
    res.end(Buffer.from(await response.arrayBuffer()));
  } catch (err) {
    res.writeHead(500).end(JSON.stringify({ error: String(err) }));
  }
}).listen(PORT, () => console.log(`API ready on http://localhost:${PORT}/api/...`));
