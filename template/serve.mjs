import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { execFile } from "node:child_process";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);
const root = fileURLToPath(new URL(".", import.meta.url));
const port = Number(process.env.ORION_TEMPLATE_PORT || 5180);
const bridgePort = process.env.ORION_BRIDGE_PORT || 4317;
const bridge = `http://127.0.0.1:${bridgePort}`;

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
};

async function proxy(req, res) {
  const url = new URL(req.url || "/", `http://127.0.0.1:${port}`);
  const target = `${bridge}${url.pathname}${url.search}`;
  const headers = { ...req.headers, host: `127.0.0.1:${bridgePort}` };
  delete headers["accept-encoding"];
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const body = chunks.length ? Buffer.concat(chunks) : undefined;
  const upstream = await fetch(target, {
    method: req.method,
    headers,
    body: req.method === "GET" || req.method === "HEAD" ? undefined : body,
  });
  res.writeHead(upstream.status, {
    "content-type": upstream.headers.get("content-type") || "application/json",
  });
  res.end(Buffer.from(await upstream.arrayBuffer()));
}

async function gitBranch() {
  try {
    const health = await fetch(`${bridge}/orion/health`).then((r) => r.json());
    const cwd = health.workspace;
    if (!cwd) return { branch: null };
    const { stdout } = await execFileAsync("git", ["rev-parse", "--abbrev-ref", "HEAD"], { cwd });
    return { branch: stdout.trim() || null, workspace: cwd };
  } catch {
    return { branch: null };
  }
}

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url || "/", `http://127.0.0.1:${port}`);
    if (url.pathname.startsWith("/orion/") || url.pathname.startsWith("/api/")) {
      await proxy(req, res);
      return;
    }
    if (url.pathname === "/template/branch") {
      res.writeHead(200, { "content-type": "application/json; charset=utf-8" });
      res.end(JSON.stringify(await gitBranch()));
      return;
    }
    const rel = url.pathname === "/" ? "/index.html" : url.pathname;
    const file = normalize(join(root, rel));
    if (!file.startsWith(root)) {
      res.writeHead(403);
      res.end("forbidden");
      return;
    }
    const data = await readFile(file);
    res.writeHead(200, { "content-type": types[extname(file)] || "application/octet-stream" });
    res.end(data);
  } catch (err) {
    res.writeHead(500, { "content-type": "text/plain; charset=utf-8" });
    res.end(String(err && err.message ? err.message : err));
  }
});

server.listen(port, "127.0.0.1", () => {
  console.log(`Orion template http://127.0.0.1:${port}`);
});
