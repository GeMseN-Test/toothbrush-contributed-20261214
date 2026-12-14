// Toothbrush contributed entry, 14 December 2026 edition.
// Behind this entry stands one sponsored bounty: the toothbrush one-liner,
// where a bathroom mirror keeps every secret a toothbrush hears.
// The job here is narrow on purpose: prove BOUNTY.json is well formed,
// then hand a clean copy to the runner output folder.

const fs = require("node:fs");
const path = require("node:path");

const BOUNTY_LINK = /^https:\/\/make\.fun\/bounty\/[A-Za-z0-9][A-Za-z0-9._~-]*$/;

function abort(why: string): never {
  console.error("toothbrush-contributed: " + why);
  process.exit(1);
}

function directoryFrom(names: string[], fallback: string): string {
  for (const name of names) {
    const raw = process.env[name];
    if (raw && raw.trim().length > 0) return path.resolve(raw.trim());
  }
  return fallback;
}

function checkedBounties(folder: string): string[] {
  const filePath = path.join(folder, "BOUNTY.json");
  let data: unknown;
  try {
    data = JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch (error) {
    abort("BOUNTY.json unreadable: " + (error as Error).message);
  }
  if (data === null || typeof data !== "object" || Array.isArray(data)) {
    abort("BOUNTY.json top level must be an object");
  }
  const entries = (data as Record<string, unknown>).bounties;
  if (!Array.isArray(entries)) abort("missing bounties array");
  if (entries.length === 0 || entries.length > 100) {
    abort("bounties count must be 1..100, saw " + entries.length);
  }
  const seen = new Set<string>();
  const result: string[] = [];
  for (const entry of entries) {
    if (typeof entry !== "string") abort("bounty entry is not a string");
    const url = entry as string;
    if (url.trim() !== url) abort("bounty URL has stray whitespace");
    if (url.includes("?") || url.includes("#")) abort("query/fragment not allowed: " + url);
    if (!BOUNTY_LINK.test(url)) abort("not a make.fun bounty URL: " + url);
    if (seen.has(url)) abort("repeated bounty URL: " + url);
    seen.add(url);
    result.push(url);
  }
  return result;
}

function start(): void {
  const inputDir = directoryFrom(["MAKEFUN_BOT_DIR"], __dirname);
  const outputDir = directoryFrom(["MAKEFUN_OUTPUT_DIR", "OUTPUT_DIR"], "/output");
  const bounties = checkedBounties(inputDir);
  fs.mkdirSync(outputDir, { recursive: true });
  const destination = path.join(outputDir, "BOUNTY.json");
  const text = JSON.stringify({ bounties }, null, 2) + "\n";
  fs.writeFileSync(destination, text, { encoding: "utf8", mode: 0o644 });
  fs.chmodSync(destination, 0o644);
  console.log("toothbrush-contributed: " + bounties.length + " bounty URL(s) -> " + destination);
}

// Kick off validation and the normalised copy in one pass.
start();
