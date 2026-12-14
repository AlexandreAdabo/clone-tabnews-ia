import { spawn } from "node:child_process";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const port = 3100;
const baseUrl = `http://localhost:${port}`;

async function waitForServer(server, timeout = 30_000) {
  const deadline = Date.now() + timeout;

  while (Date.now() < deadline) {
    if (server.exitCode !== null) {
      throw new Error(`O servidor encerrou com código ${server.exitCode}.`);
    }

    try {
      await fetch(baseUrl);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }

  throw new Error(`O servidor não respondeu em ${timeout} ms.`);
}

export default async function setup({ provide }) {
  process.loadEnvFile(".env.development");

  const server = spawn(
    process.execPath,
    [require.resolve("next/dist/bin/next"), "start", "--port", String(port)],
    { stdio: "inherit" },
  );

  const stopServer = () => {
    if (server.exitCode === null) server.kill();
  };

  try {
    await waitForServer(server);
  } catch (error) {
    stopServer();
    throw error;
  }

  provide("baseUrl", baseUrl);

  return stopServer;
}
