import { spawn } from "child_process";
import { startServer } from "./express-server";

export const startStudioAndServer = async () => {
  await startServer();

  const npxProcess = spawn(process.platform === "win32" ? "npx.cmd" : "npx", [
    "remotion",
    "studio",
  ], {
    stdio: "inherit",
    shell: process.platform === "win32" ? "cmd.exe" : undefined,
    detached: false,
  });

  // Forces the process to crash in case of error
  process.on("uncaughtException", (e) => {
    console.error(e);
    npxProcess.kill();
  });
};
