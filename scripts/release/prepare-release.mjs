import { execFileSync } from "node:child_process";
import { appendFileSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import {
  updateChangelogMarkdown,
  updateDataChangelogTs,
  updatePackageJsonVersion,
} from "./changelog-updater.mjs";
import { generateReleaseNotes } from "./gemini-changelog.mjs";
import { bumpSemver, determineReleaseBump } from "./semver.mjs";

const COMMIT_DELIMITER = "---COMMIT_END---";
const FIELD_DELIMITER = "---FIELD_SEP---";

/**
 * Executes git command and returns trimmed stdout.
 * @param {string[]} args
 * @returns {string}
 */
function runGit(args) {
  return execFileSync("git", args, { encoding: "utf8" }).trim();
}

/**
 * Returns today's date in Asia/Jakarta (WIB) as YYYY-MM-DD.
 * @param {Date} [now]
 * @returns {string}
 */
function getWibDateString(now = new Date()) {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  return formatter.format(now);
}

/**
 * Parses CLI flags.
 * @param {string[]} argv
 */
function parseArgs(argv) {
  let base = "origin/main";
  let head = "origin/develop";
  let forceBump = "auto";
  let dryRun = false;
  let prBodyFile = path.resolve(".release-pr-body.md");

  for (const arg of argv) {
    if (arg.startsWith("--base=")) {
      base = arg.slice("--base=".length);
    } else if (arg.startsWith("--head=")) {
      head = arg.slice("--head=".length);
    } else if (arg.startsWith("--force-bump=")) {
      forceBump = arg.slice("--force-bump=".length) || "auto";
    } else if (arg.startsWith("--pr-body-file=")) {
      prBodyFile = path.resolve(arg.slice("--pr-body-file=".length));
    } else if (arg === "--dry-run") {
      dryRun = true;
    }
  }

  return { base, head, forceBump, dryRun, prBodyFile };
}

/**
 * Reads commits in range base..head.
 * @param {string} base
 * @param {string} head
 */
function getCommitsInRange(base, head) {
  const raw = runGit([
    "log",
    `${base}..${head}`,
    `--format=%H${FIELD_DELIMITER}%s${FIELD_DELIMITER}%b${COMMIT_DELIMITER}`,
  ]);

  if (!raw) return [];

  return raw
    .split(COMMIT_DELIMITER)
    .map((chunk) => chunk.trim())
    .filter(Boolean)
    .map((chunk) => {
      const [hash = "", subject = "", body = ""] = chunk.split(FIELD_DELIMITER);
      return {
        hash: hash.trim(),
        subject: subject.trim(),
        body: body.trim(),
      };
    });
}

/**
 * Reads changed files in range base..head.
 * @param {string} base
 * @param {string} head
 * @returns {string[]}
 */
function getChangedFilesInRange(base, head) {
  const raw = runGit(["diff", "--name-only", `${base}..${head}`]);
  if (!raw) return [];
  return raw
    .split(/\r?\n/)
    .map((f) => f.trim())
    .filter(Boolean);
}

/**
 * Reads diff stat in range base..head.
 * @param {string} base
 * @param {string} head
 * @returns {string}
 */
function getDiffStatInRange(base, head) {
  return runGit(["diff", "--stat", `${base}..${head}`]);
}

/**
 * Writes key=value pairs to GITHUB_OUTPUT when running in GitHub Actions.
 * @param {Record<string, string>} outputs
 */
function writeGitHubOutputs(outputs) {
  const outputPath = process.env.GITHUB_OUTPUT;
  if (!outputPath) return;

  const lines = Object.entries(outputs).map(([key, value]) => {
    const str = String(value);
    if (str.includes("\n")) {
      const delimiter = `EOF_${key.toUpperCase()}`;
      return `${key}<<${delimiter}\n${str}\n${delimiter}`;
    }
    return `${key}=${str}`;
  });

  appendFileSync(outputPath, `${lines.join("\n")}\n`, "utf8");
}

/**
 * Builds the Pull Request body in Indonesian.
 */
function buildPrBody({
  previousVersion,
  nextVersion,
  bumpType,
  releaseDate,
  notes,
  relevantCommits,
}) {
  const changesList = notes.changes
    .map((c) => `- **[${c.type}] ${c.title}**: ${c.description}`)
    .join("\n");

  const commitsList = relevantCommits
    .slice(0, 30)
    .map((c) => `- \`${c.hash.slice(0, 7)}\` ${c.subject}`)
    .join("\n");

  return `## Rilis Harian v${nextVersion}

- **Versi Sebelumnya:** \`v${previousVersion}\`
- **Versi Baru:** \`v${nextVersion}\` (\`${bumpType}\`)
- **Tanggal Rilis (WIB):** ${releaseDate}
- **Sumber Catatan Rilis:** ${notes.source === "gemini" ? "Gemini 2.5 Flash" : "Fallback Deterministik"}

### Ringkasan
> **${notes.title}**
>
> ${notes.summary}

### Daftar Perubahan
${changesList}

<details>
<summary>Daftar Commit (${relevantCommits.length} commit relevan)</summary>

${commitsList}

</details>

---
*PR ini dibuat secara otomatis oleh workflow Daily Release Prep. Saat di-merge ke \`main\`, tag \`v${nextVersion}\` dan GitHub Release akan dibuat otomatis lalu disinkronkan kembali ke \`develop\`.*
`;
}

async function main() {
  const { base, head, forceBump, dryRun, prBodyFile } = parseArgs(
    process.argv.slice(2)
  );

  const commits = getCommitsInRange(base, head);
  const changedFiles = getChangedFilesInRange(base, head);
  const decision = determineReleaseBump(commits, changedFiles, forceBump);

  if (!decision.shouldRelease || !decision.bumpType) {
    console.log(
      `[prepare-release] Tidak ada perubahan relevan di ${base}..${head}. Rilis dilewati.`
    );
    writeGitHubOutputs({ should_release: "false" });
    return;
  }

  const pkgPath = path.resolve("package.json");
  const changelogMdPath = path.resolve("CHANGELOG.md");
  const dataChangelogPath = path.resolve("data/changelog.ts");

  const pkgContent = readFileSync(pkgPath, "utf8");
  const previousVersion = JSON.parse(pkgContent).version;
  const nextVersion = bumpSemver(previousVersion, decision.bumpType);
  const releaseDate = getWibDateString();
  const diffStat = getDiffStatInRange(base, head);

  console.log(
    `[prepare-release] Preparing v${nextVersion} (${decision.bumpType}) from v${previousVersion} (${decision.relevantCommits.length} relevant commits)`
  );

  const notes = await generateReleaseNotes({
    version: nextVersion,
    bumpType: decision.bumpType,
    relevantCommits: decision.relevantCommits,
    diffStat,
  });

  const updatedPkg = updatePackageJsonVersion(pkgContent, nextVersion);
  const updatedChangelogMd = updateChangelogMarkdown(
    readFileSync(changelogMdPath, "utf8"),
    {
      version: nextVersion,
      releaseDate,
      changes: notes.changes,
    }
  );
  const updatedDataTs = updateDataChangelogTs(
    readFileSync(dataChangelogPath, "utf8"),
    {
      version: nextVersion,
      title: notes.title,
      releaseDate,
      isMajor: decision.bumpType === "major",
      summary: notes.summary,
      changes: notes.changes,
    }
  );

  const prTitle = `chore(release): v${nextVersion} - ${notes.title}`;
  const prBody = buildPrBody({
    previousVersion,
    nextVersion,
    bumpType: decision.bumpType,
    releaseDate,
    notes,
    relevantCommits: decision.relevantCommits,
  });

  if (!dryRun) {
    writeFileSync(pkgPath, updatedPkg, "utf8");
    writeFileSync(changelogMdPath, updatedChangelogMd, "utf8");
    writeFileSync(dataChangelogPath, updatedDataTs, "utf8");
    writeFileSync(prBodyFile, prBody, "utf8");
  } else {
    console.log("[prepare-release] Dry run mode — no files written.");
    console.log(`PR Title: ${prTitle}`);
  }

  writeGitHubOutputs({
    should_release: "true",
    version: nextVersion,
    previous_version: previousVersion,
    bump_type: decision.bumpType,
    release_date: releaseDate,
    pr_title: prTitle,
    pr_body_file: prBodyFile,
    changelog_source: notes.source,
  });
}

main().catch((error) => {
  console.error("[prepare-release] Fatal error:", error);
  process.exit(1);
});
