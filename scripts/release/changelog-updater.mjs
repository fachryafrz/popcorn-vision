/**
 * Synchronized Release File Updaters
 * Updates package.json, CHANGELOG.md, and data/changelog.ts in lockstep.
 * Zero external dependencies.
 */

const SECTION_ORDER = [
  { key: "feat", heading: "### Added" },
  { key: "ui", heading: "### Improved" },
  { key: "perf", heading: "### Performance" },
  { key: "fix", heading: "### Fixed" },
  { key: "refactor", heading: "### Changed" },
];

/**
 * Updates the version field in package.json content.
 * @param {string} content
 * @param {string} newVersion
 * @returns {string}
 */
export function updatePackageJsonVersion(content, newVersion) {
  const pkg = JSON.parse(content);
  pkg.version = newVersion;
  return `${JSON.stringify(pkg, null, 2)}\n`;
}

/**
 * Formats a Keep a Changelog section for a release.
 * @param {{
 *   version: string,
 *   releaseDate: string,
 *   changes: Array<{ type: "feat" | "fix" | "perf" | "refactor" | "ui", title: string, description: string }>
 * }} params
 * @returns {string}
 */
export function formatChangelogMarkdownSection({
  version,
  releaseDate,
  changes,
}) {
  const grouped = new Map();
  for (const item of changes) {
    const list = grouped.get(item.type) ?? [];
    list.push(item);
    grouped.set(item.type, list);
  }

  const parts = [`## [${version}] - ${releaseDate}`, ""];

  for (const { key, heading } of SECTION_ORDER) {
    const items = grouped.get(key);
    if (!items || items.length === 0) continue;
    parts.push(heading);
    for (const item of items) {
      parts.push(`- **${item.title}**: ${item.description}`);
    }
    parts.push("");
  }

  parts.push("---");
  return parts.join("\n");
}

/**
 * Inserts a new release section at the top of CHANGELOG.md.
 * Replaces an existing section if the exact version already exists.
 * @param {string} content
 * @param {{
 *   version: string,
 *   releaseDate: string,
 *   changes: Array<{ type: "feat" | "fix" | "perf" | "refactor" | "ui", title: string, description: string }>
 * }} params
 * @returns {string}
 */
export function updateChangelogMarkdown(content, params) {
  const newSection = formatChangelogMarkdownSection(params);
  const escapedVersion = params.version.replace(/\./g, "\\.");
  const existingVersionRegex = new RegExp(
    `## \\[${escapedVersion}\\][\\s\\S]*?\\n---\\n*`,
    "m"
  );

  const cleanedContent = content.replace(existingVersionRegex, "");
  const headerDividerRegex = /^(# Changelog[\s\S]*?\n---\n*)/m;
  const match = headerDividerRegex.exec(cleanedContent);

  if (match) {
    const header = match[1].replace(/\n+$/, "");
    const rest = cleanedContent.slice(match[0].length).replace(/^\n+/, "");
    return `${header}\n\n${newSection}\n\n${rest}`;
  }

  return `# Changelog\n\nAll notable changes to Popcorn Vision are documented in this file.\n\nThe format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),\nand this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).\n\n---\n\n${newSection}\n\n${cleanedContent.replace(/^\n+/, "")}`;
}

/**
 * Extracts release notes for a specific version from CHANGELOG.md.
 * @param {string} content
 * @param {string} version
 * @returns {string}
 */
export function extractReleaseNotes(content, version) {
  const cleanVersion = String(version).trim().replace(/^v/, "");
  const lines = content.split(/\r?\n/);
  const headingPrefix = `## [${cleanVersion}]`;

  const startIndex = lines.findIndex((line) =>
    line.trim().startsWith(headingPrefix)
  );
  if (startIndex === -1) {
    return "";
  }

  const bodyLines = [];
  for (let i = startIndex + 1; i < lines.length; i++) {
    const trimmed = lines[i].trim();
    if (trimmed === "---" || /^## \[/.test(trimmed)) {
      break;
    }
    bodyLines.push(lines[i]);
  }

  return bodyLines.join("\n").trim();
}

/**
 * Formats a ChangelogMilestone entry for data/changelog.ts.
 * @param {{
 *   version: string,
 *   title: string,
 *   releaseDate: string,
 *   isMajor?: boolean,
 *   summary: string,
 *   changes: Array<{ type: "feat" | "fix" | "perf" | "refactor" | "ui", title: string, description: string }>
 * }} milestone
 * @returns {string}
 */
export function formatDataMilestoneEntry(milestone) {
  const lines = [
    "  {",
    `    version: ${JSON.stringify(milestone.version)},`,
    `    title: ${JSON.stringify(milestone.title)},`,
    `    releaseDate: ${JSON.stringify(milestone.releaseDate)},`,
    "    isLatest: true,",
  ];

  if (milestone.isMajor) {
    lines.push("    isMajor: true,");
  }

  lines.push(`    summary:\n      ${JSON.stringify(milestone.summary)},`);
  lines.push("    changes: [");

  for (const item of milestone.changes) {
    lines.push("      {");
    lines.push(`        type: ${JSON.stringify(item.type)},`);
    lines.push(`        title: ${JSON.stringify(item.title)},`);
    lines.push(
      `        description:\n          ${JSON.stringify(item.description)},`
    );
    lines.push("      },");
  }

  lines.push("    ],");
  lines.push("  },");
  return lines.join("\n");
}

/**
 * Prepends a new milestone to CHANGELOG_MILESTONES in data/changelog.ts
 * and ensures only the new entry has `isLatest: true`.
 * @param {string} content
 * @param {{
 *   version: string,
 *   title: string,
 *   releaseDate: string,
 *   isMajor?: boolean,
 *   summary: string,
 *   changes: Array<{ type: "feat" | "fix" | "perf" | "refactor" | "ui", title: string, description: string }>
 * }} milestone
 * @returns {string}
 */
export function updateDataChangelogTs(content, milestone) {
  const withoutOldLatest = content.replace(/^[ \t]*isLatest:\s*true,\r?\n/gm, "");

  const arrayStartRegex =
    /(export const CHANGELOG_MILESTONES\s*:\s*readonly ChangelogMilestone\[\]\s*=\s*\[\s*(?:\r?\n[ \t]*\/\/[^\r\n]*)*\r?\n)/;
  const match = arrayStartRegex.exec(withoutOldLatest);

  if (!match) {
    throw new Error(
      "Could not locate CHANGELOG_MILESTONES array in data/changelog.ts"
    );
  }

  const entry = formatDataMilestoneEntry(milestone);
  const insertPos = match.index + match[0].length;
  return (
    withoutOldLatest.slice(0, insertPos) +
    entry +
    "\n" +
    withoutOldLatest.slice(insertPos)
  );
}
