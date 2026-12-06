// Pulls the private blog posts into content/writing before a build.
//
// The public repo git-ignores content/writing/*. On Vercel (or any CI) set:
//   CONTENT_REPO  e.g. "rishabh21g/rishabh23g-writing"  (a private GitHub repo with the .mdx files at its root)
//   CONTENT_TOKEN a fine-grained GitHub token with read-only "Contents" access to that repo
// Locally, if content/writing already has posts, nothing happens.
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdtempSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const dest = join(process.cwd(), "content", "writing");
const hasPosts = existsSync(dest) && readdirSync(dest).some((f) => f.endsWith(".mdx"));
const repo = process.env.CONTENT_REPO;
const token = process.env.CONTENT_TOKEN;

if (hasPosts) {
  console.log("[content] using local posts in content/writing");
  process.exit(0);
}
if (!repo || !token) {
  console.log("[content] CONTENT_REPO / CONTENT_TOKEN not set; building without posts");
  process.exit(0);
}

const tmp = mkdtempSync(join(tmpdir(), "writing-"));
try {
  execFileSync(
    "git",
    ["clone", "--depth", "1", `https://x-access-token:${token}@github.com/${repo}.git`, tmp],
    { stdio: ["ignore", "ignore", "pipe"] },
  );
  for (const f of readdirSync(tmp)) {
    if (f.endsWith(".mdx") || f === "meta.json") cpSync(join(tmp, f), join(dest, f));
  }
  console.log(`[content] pulled ${readdirSync(dest).filter((f) => f.endsWith(".mdx")).length} posts from ${repo}`);
} catch (err) {
  // Never print the token; fail the build so a broken fetch doesn't silently ship an empty blog.
  console.error("[content] failed to clone CONTENT_REPO:", String(err.message).replaceAll(token, "***"));
  // exitCode (not exit) so `finally` still deletes the clone, whose .git/config holds the token URL
  process.exitCode = 1;
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
