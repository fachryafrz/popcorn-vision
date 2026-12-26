import { appendFileSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { extractReleaseNotes } from "./changelog-updater.mjs";

const pkgPath = path.resolve("package.json");
const changelogPath = path.resolve("CHANGELOG.md");
const outBodyPath = path.resolve(
  process.env.RUNNER_TEMP
    ? path.join(process.env.RUNNER_TEMP, "github-release-body.md")
    : ".github-release-body.md"
);

const pkg = JSON.parse(readFileSync(pkgPath, "utf8"));
const version = String(pkg.version).trim();
const tag = `v${version}`;

const changelogContent = readFileSync(changelogPath, "utf8");
const extracted = extractReleaseNotes(changelogContent, version);

const body = extracted
  ? `## Popcorn Vision ${tag}\n\n${extracted}\n`
  : `## Popcorn Vision ${tag}\n\nRilis harian versi ${tag}.\n`;

writeFileSync(outBodyPath, body, "utf8");

if (process.env.GITHUB_OUTPUT) {
  appendFileSync(
    process.env.GITHUB_OUTPUT,
    `version=${version}\ntag=${tag}\nrelease_body_file=${outBodyPath}\n`,
    "utf8"
  );
} else {
  console.log(`version=${version}`);
  console.log(`tag=${tag}`);
  console.log(`release_body_file=${outBodyPath}`);
}
