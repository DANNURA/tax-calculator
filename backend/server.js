import http from "node:http";
import { readFile } from "node:fs/promises";
import { URL } from "node:url";

const port = Number(process.env.PORT) || 3001;
const dbPath = new URL("./db.json", import.meta.url);

const sendJson = (res, statusCode, body) => {
  const payload = JSON.stringify(body);
  res.writeHead(statusCode, {
    "Content-Type": "application/json",
    "Content-Length": Buffer.byteLength(payload),
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  });
  res.end(payload);
};

const sendText = (res, statusCode, body) => {
  res.writeHead(statusCode, {
    "Content-Type": "text/plain",
    "Content-Length": Buffer.byteLength(body),
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET,OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  });
  res.end(body);
};

const server = http.createServer(async (req, res) => {
  if (!req.url) {
    sendText(res, 400, "Bad Request");
    return;
  }

  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET,OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    });
    res.end();
    return;
  }

  const requestUrl = new URL(req.url, `http://${req.headers.host}`);
  if (req.method === "GET" && requestUrl.pathname === "/products") {
    try {
      const file = await readFile(dbPath, "utf8");
      const data = JSON.parse(file);
      sendJson(res, 200, data.products ?? []);
    } catch (error) {
      sendJson(res, 500, { error: "Failed to load products" });
    }
    return;
  }

  sendText(res, 404, "Not Found");
});

server.listen(port, () => {
  console.log(`API running on http://localhost:${port}`);
});
