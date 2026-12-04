import { serveStdio } from "@modelcontextprotocol/server/stdio";
import { pathToFileURL } from "node:url";
import path from "node:path";
import { createAppServer, createMcpBridge } from "./server.mjs";
import { createNamibMcpServer } from "./mcp-tools.mjs";

export { createNamibMcpServer };

async function main() {
  const bridge = createMcpBridge();
  const webServer = createAppServer({ mcpBridge: bridge });
  const parsedPort = Number(process.env.PORT || 4173);
  const port = Number.isInteger(parsedPort) && parsedPort > 0 && parsedPort < 65536 ? parsedPort : 4173;
  const host = process.env.HOST || "127.0.0.1";
  await new Promise((resolve, reject) => {
    webServer.once("error", reject);
    webServer.listen(port, host, resolve);
  });
  process.stderr.write("Namib est servi sur http://" + host + ":" + port + " (MCP HTTP sur /mcp · partage opt-in désactivé par défaut).\n");
  process.stdin.once("end", () => webServer.close());
  serveStdio(() => createNamibMcpServer(bridge), { onerror: (error) => process.stderr.write("MCP · " + error.message + "\n") });
}

const invokedPath = process.argv[1] ? pathToFileURL(path.resolve(process.argv[1])).href : "";
if (invokedPath === import.meta.url) {
  main().catch((error) => {
    process.stderr.write("Namib MCP · " + error.message + "\n");
    process.exitCode = 1;
  });
}
