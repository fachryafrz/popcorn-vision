/**
 * Semantic Versioning & Commit Relevance Utilities
 * Zero external dependencies — pure Node.js ESM.
 */

const SEMVER_REGEX = /^(\d+)\.(\d+)\.(\d+)$/;

const HOUSEKEEPING_SUBJECT_PATTERNS = [
  /^chore\(release\):/i,
  /^chore:\s*release\b/i,
  /^release:\s*v?\d+\.\d+\.\d+/i,
  /^Merge branch ['"]?(?:main|develop|release\/daily)['"]?/i,
  /^Merge pull request #\d+/i,
  /^Merge remote-tracking branch/i,
];

const HOUSEKEEPING_ONLY_FILES = new Set([
  "package.json",
  "CHANGELOG.md",
  "data/changelog.ts",
]);

/**
 * Parses a SemVer string into numeric components.
 * @param {string} version
 * @returns {{ major: number, minor: number, patch: number }}
 */
export function parseSemver(version) {
  const trimmed = String(version).trim().replace(/^v/, "");
  const match = SEMVER_REGEX.exec(trimmed);
  if (!match) {
    throw new Error(`Invalid SemVer version: "${version}"`);
  }
  return {
    major: Number(match[1]),
    minor: Number(match[2]),
    patch: Number(match[3]),
  };
}

/**
 * Bumps a SemVer string by the given bump level.
 * @param {string} version
 * @param {"major" | "minor" | "patch"} bumpType
 * @returns {string}
 */
export function bumpSemver(version, bumpType) {
  const { major, minor, patch } = parseSemver(version);
  switch (bumpType) {
    case "major":
      return `${major + 1}.0.0`;
    case "minor":
      return `${major}.${minor + 1}.0`;
    case "patch":
      return `${major}.${minor}.${patch + 1}`;
    default:
      throw new Error(`Unsupported bump type: "${bumpType}"`);
  }
}

/**
 * Checks whether a commit is pure release housekeeping.
 * @param {{ subject: string, body?: string }} commit
 * @returns {boolean}
 */
export function isHousekeepingCommit(commit) {
  const subject = (commit.subject ?? "").trim();
  if (!subject) return true;
  return HOUSEKEEPING_SUBJECT_PATTERNS.some((pattern) => pattern.test(subject));
}

/**
 * Classifies a single commit's SemVer impact and conventional type.
 * @param {{ subject: string, body?: string }} commit
 * @returns {{ bump: "major" | "minor" | "patch" | "none", type: "feat" | "fix" | "perf" | "refactor" | "ui", scope: string | null, description: string }}
 */
export function classifyCommit(commit) {
  const subject = (commit.subject ?? "").trim();
  const body = (commit.body ?? "").trim();

  if (isHousekeepingCommit({ subject, body })) {
    return {
      bump: "none",
      type: "refactor",
      scope: null,
      description: subject,
    };
  }

  const hasBreakingFooter = /^BREAKING[ -]CHANGE:/m.test(body);
  const conventionalMatch =
    /^([a-zA-Z]+)(?:\(([^)]+)\))?(!)?:\s*(.+)$/.exec(subject);

  if (conventionalMatch) {
    const rawType = conventionalMatch[1].toLowerCase();
    const scope = conventionalMatch[2]?.trim() || null;
    const hasBang = Boolean(conventionalMatch[3]);
    const description = conventionalMatch[4].trim();

    let bump = "patch";
    if (hasBang || hasBreakingFooter) {
      bump = "major";
    } else if (rawType === "feat") {
      bump = "minor";
    }

    let changelogType = "fix";
    if (rawType === "feat") {
      changelogType = "feat";
    } else if (rawType === "perf") {
      changelogType = "perf";
    } else if (rawType === "ui" || rawType === "style") {
      changelogType = "ui";
    } else if (rawType === "refactor" || rawType === "chore" || rawType === "build" || rawType === "ci" || rawType === "docs") {
      changelogType = "refactor";
    } else if (rawType === "fix") {
      changelogType = "fix";
    }

    return {
      bump,
      type: changelogType,
      scope,
      description,
    };
  }

  return {
    bump: hasBreakingFooter ? "major" : "patch",
    type: "fix",
    scope: null,
    description: subject,
  };
}

/**
 * Determines whether changed files contain anything beyond release housekeeping.
 * @param {string[]} changedFiles
 * @returns {boolean}
 */
export function hasRelevantFileChanges(changedFiles) {
  if (!Array.isArray(changedFiles) || changedFiles.length === 0) {
    return false;
  }
  return changedFiles.some((file) => !HOUSEKEEPING_ONLY_FILES.has(file.trim()));
}

/**
 * Computes the deterministic SemVer bump from commits and changed files.
 * @param {Array<{ hash?: string, subject: string, body?: string }>} commits
 * @param {string[]} changedFiles
 * @param {"auto" | "major" | "minor" | "patch"} [forceBump="auto"]
 * @returns {{ shouldRelease: boolean, bumpType: "major" | "minor" | "patch" | null, relevantCommits: Array<{ hash?: string, subject: string, body?: string, classified: ReturnType<typeof classifyCommit> }> }}
 */
export function determineReleaseBump(commits, changedFiles, forceBump = "auto") {
  const relevantCommits = commits
    .filter((c) => !isHousekeepingCommit(c))
    .map((c) => ({
      ...c,
      classified: classifyCommit(c),
    }));

  const hasFiles = hasRelevantFileChanges(changedFiles);

  if (forceBump !== "auto") {
    if (!["major", "minor", "patch"].includes(forceBump)) {
      throw new Error(`Invalid forceBump value: "${forceBump}"`);
    }
    if (relevantCommits.length === 0 && !hasFiles) {
      return { shouldRelease: false, bumpType: null, relevantCommits: [] };
    }
    return {
      shouldRelease: true,
      bumpType: forceBump,
      relevantCommits,
    };
  }

  if (relevantCommits.length === 0 || !hasFiles) {
    return {
      shouldRelease: false,
      bumpType: null,
      relevantCommits: [],
    };
  }

  let bumpType = "patch";
  for (const item of relevantCommits) {
    if (item.classified.bump === "major") {
      bumpType = "major";
      break;
    }
    if (item.classified.bump === "minor") {
      bumpType = "minor";
    }
  }

  return {
    shouldRelease: true,
    bumpType,
    relevantCommits,
  };
}
