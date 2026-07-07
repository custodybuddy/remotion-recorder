import { execFile } from "node:child_process";
import { cpSync, existsSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);

const runCommand = async (
  command: string,
  args: string[],
  options?: {
    cwd?: string;
    env?: NodeJS.ProcessEnv;
  },
) => {
  try {
    const result = await execFileAsync(command, args, {
      cwd: options?.cwd,
      env: options?.env,
    });

    return {
      code: 0,
      stdout: result.stdout,
      stderr: result.stderr,
    };
  } catch (error) {
    const typedError = error as {
      code?: number;
      stdout?: string;
      stderr?: string;
    };

    return {
      code: typedError.code ?? 1,
      stdout: typedError.stdout ?? "",
      stderr: typedError.stderr ?? "",
    };
  }
};

const tmp = path.join(tmpdir(), "recorder");

const gitStatus = await runCommand("git", ["status", "--porcelain"]);

if (gitStatus.code !== 0) {
  console.error(gitStatus.stderr);
  process.exit(gitStatus.code);
}

if (gitStatus.stdout.trim().length > 0) {
  console.error(
    "Your Git status is dirty. Please commit or stash your changes before running this script.",
  );
  process.exit(1);
}

const cloneResult = await runCommand(
  "git",
  ["clone", "https://github.com/remotion-dev/recorder.git", tmp, "--depth=1"],
  {
    env: {
      ...process.env,
      GIT_LFS_SKIP_SMUDGE: "1",
    },
  },
);

if (cloneResult.code !== 0) {
  console.error(cloneResult.stderr);
  process.exit(cloneResult.code);
}

const getFilesInGit = async (folder: string) => {
  return (await runCommand("git", ["ls-files"], { cwd: folder })).stdout
    .split("\n")
    .filter(Boolean)
    .filter((file) => {
      if (file.startsWith("public")) {
        return false;
      }

      if (file === ".gitattributes") {
        return false;
      }

      if (file.startsWith("config")) {
        const knownConfigs = [
          "endcard.ts",
          "fonts.ts",
          "fps.ts",
          "layout.ts",
          "scenes.ts",
          "server.ts",
          "sounds.ts",
          "themes.ts",
          "transitions.ts",
          "autocorrect.ts",
          "whisper.ts",
          "cameras.ts",
        ];

        // Don't override config files with defaults
        if (knownConfigs.some((f) => file.endsWith(f))) {
          return false;
        }

        return true;
      }

      if (file.endsWith("Root.tsx")) {
        return false;
      }

      return true;
    });
};

const filesInUpstream = await getFilesInGit(tmp);
const filesInCurrent = await getFilesInGit(process.cwd());

const filesNotInUpstream = filesInCurrent.filter(
  (file) => !filesInUpstream.includes(file),
);

for (const file of filesInUpstream) {
  const fullPath = path.join(tmp, file);
  cpSync(fullPath, path.join(process.cwd(), file));
}

for (const file of filesNotInUpstream) {
  const fullPath = path.join(process.cwd(), file);
  if (existsSync(fullPath)) {
    rmSync(fullPath);
  }
}

rmSync(tmp, { recursive: true, force: true });

const statusResult = await runCommand("git", ["status"]);
process.stdout.write(statusResult.stdout);
process.stderr.write(statusResult.stderr);

console.log(
  "Pulled files from the current main branch of the Recorder (except public, config and Root.tsx)",
);
console.log("Please review the changes and commit them.");
