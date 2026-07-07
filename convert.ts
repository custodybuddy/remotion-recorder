import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { readdirSync, renameSync, unlinkSync } from "fs";

const execFileAsync = promisify(execFile);

const folder = "lasvegas";

const files = readdirSync(`public/${folder}`);

for (const file of files) {
  if (
    file.toLowerCase().endsWith(".mov") ||
    file.toLowerCase().endsWith(".mp4")
  ) {
    await execFileAsync("ffmpeg", [
      "-i",
      `public/${folder}/${file}`,
      `public/${folder}/_${file}.mp4`,
    ]);
    unlinkSync(`public/${folder}/${file}`);
    renameSync(
      `public/${folder}/_${file}.mp4`,
      `public/${folder}/${file.split(".")[0]}.mp4`,
    );
  }
}
