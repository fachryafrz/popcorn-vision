import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  extractReleaseNotes,
  updateChangelogMarkdown,
  updateDataChangelogTs,
  updatePackageJsonVersion,
} from "../changelog-updater.mjs";
import {
  buildFallbackChangelog,
  generateReleaseNotes,
  normalizeGeminiPayload,
} from "../gemini-changelog.mjs";
import {
  bumpSemver,
  classifyCommit,
  determineReleaseBump,
  hasRelevantFileChanges,
  isHousekeepingCommit,
  parseSemver,
} from "../semver.mjs";

describe("semver utilities", () => {
  it("parses and bumps SemVer versions accurately", () => {
    assert.deepEqual(parseSemver("2.13.14"), {
      major: 2,
      minor: 13,
      patch: 14,
    });
    assert.deepEqual(parseSemver("v1.0.2"), { major: 1, minor: 0, patch: 2 });
    assert.equal(bumpSemver("2.13.14", "patch"), "2.13.15");
    assert.equal(bumpSemver("2.13.14", "minor"), "2.14.0");
    assert.equal(bumpSemver("2.13.14", "major"), "3.0.0");
    assert.throws(() => parseSemver("invalid"), /Invalid SemVer/);
  });

  it("detects release housekeeping commits", () => {
    assert.equal(
      isHousekeepingCommit({ subject: "chore(release): v2.13.14" }),
      true
    );
    assert.equal(
      isHousekeepingCommit({ subject: "Merge branch 'main' into develop" }),
      true
    );
    assert.equal(
      isHousekeepingCommit({ subject: "Merge pull request #42 from org/main" }),
      true
    );
    assert.equal(
      isHousekeepingCommit({ subject: "feat(watchlist): add sort filter" }),
      false
    );
  });

  it("classifies commits deterministically", () => {
    assert.equal(
      classifyCommit({ subject: "feat!: redesign home layout" }).bump,
      "major"
    );
    assert.equal(
      classifyCommit({
        subject: "feat(api): update response",
        body: "BREAKING CHANGE: removed legacy field",
      }).bump,
      "major"
    );
    assert.equal(
      classifyCommit({ subject: "feat(search): add genre filter" }).bump,
      "minor"
    );
    assert.equal(
      classifyCommit({ subject: "fix(player): resolve buffering issue" }).bump,
      "patch"
    );
    assert.equal(
      classifyCommit({ subject: "perf(cdn): optimize image caching" }).bump,
      "patch"
    );
    assert.equal(
      classifyCommit({ subject: "ui(navbar): refine spacing" }).type,
      "ui"
    );
  });

  it("skips release when only housekeeping commits or files exist", () => {
    const res1 = determineReleaseBump(
      [{ subject: "chore(release): v2.13.14" }],
      ["package.json", "CHANGELOG.md", "data/changelog.ts"]
    );
    assert.equal(res1.shouldRelease, false);
    assert.equal(res1.bumpType, null);

    assert.equal(
      hasRelevantFileChanges(["package.json", "CHANGELOG.md"]),
      false
    );
    assert.equal(
      hasRelevantFileChanges(["package.json", "app/page.tsx"]),
      true
    );
  });

  it("determines highest bump across commits and respects forceBump", () => {
    const commits = [
      { subject: "fix(auth): handle expired token" },
      { subject: "feat(diary): add rewatch counter" },
    ];
    const files = ["convex/diary.ts", "lib/auth-client.ts"];

    const autoRes = determineReleaseBump(commits, files, "auto");
    assert.equal(autoRes.shouldRelease, true);
    assert.equal(autoRes.bumpType, "minor");

    const forcedRes = determineReleaseBump(commits, files, "major");
    assert.equal(forcedRes.shouldRelease, true);
    assert.equal(forcedRes.bumpType, "major");
  });
});

describe("changelog & version file updaters", () => {
  it("updates package.json version", () => {
    const input = '{\n  "name": "popcorn-vision",\n  "version": "2.13.14"\n}\n';
    const updated = updatePackageJsonVersion(input, "2.14.0");
    assert.equal(JSON.parse(updated).version, "2.14.0");
  });

  it("updates CHANGELOG.md and extracts release notes for the version", () => {
    const existing = `# Changelog

All notable changes to Popcorn Vision are documented in this file.

---

## [2.13.14] - 2026-12-19

### Improved
- **Faster Visits**: Cached static assets longer.

---
`;

    const updated = updateChangelogMarkdown(existing, {
      version: "2.14.0",
      releaseDate: "2026-12-26",
      changes: [
        {
          type: "feat",
          title: "Filter Genre Baru",
          description: "Kini kamu bisa memfilter daftar tontonan berdasarkan genre.",
        },
        {
          type: "fix",
          title: "Perbaikan Pemutar",
          description: "Memperbaiki kendala pemutar video saat berpindah episode.",
        },
      ],
    });

    assert.match(updated, /## \[2\.14\.0\] - 2026-12-26/);
    assert.match(updated, /### Added/);
    assert.match(updated, /### Fixed/);
    assert.match(updated, /## \[2\.13\.14\] - 2026-12-19/);

    const extracted = extractReleaseNotes(updated, "v2.14.0");
    assert.match(extracted, /### Added/);
    assert.match(extracted, /Filter Genre Baru/);
    assert.doesNotMatch(extracted, /2\.13\.14/);
  });

  it("updates data/changelog.ts with single isLatest: true at index 0", () => {
    const existingTs = `export type ChangelogType = "feat" | "fix" | "perf" | "refactor" | "ui";

export const CHANGELOG_MILESTONES: readonly ChangelogMilestone[] = [
  // --- 2026 Milestones ---
  {
    version: "2.13.14",
    title: "Lighter Browsing",
    releaseDate: "2026-12-19",
    isLatest: true,
    summary: "Old summary.",
    changes: [],
  },
] as const;
`;

    const updatedTs = updateDataChangelogTs(existingTs, {
      version: "2.14.0",
      title: "Filter Genre & Pemutar Lebih Stabil",
      releaseDate: "2026-12-26",
      isMajor: false,
      summary: "Menambahkan filter genre di daftar tontonan dan memperbaiki pemutar episode.",
      changes: [
        {
          type: "feat",
          title: "Filter Genre Baru",
          description: "Memudahkan pencarian judul favorit di daftar tontonan.",
        },
      ],
    });

    const latestMatches = updatedTs.match(/isLatest:\s*true/g) ?? [];
    assert.equal(latestMatches.length, 1);
    assert.ok(
      updatedTs.indexOf('version: "2.14.0"') <
        updatedTs.indexOf('version: "2.13.14"')
    );
  });
});

describe("gemini changelog & fallback", () => {
  it("normalizes valid Gemini JSON payload and rejects invalid ones", () => {
    const valid = normalizeGeminiPayload({
      title: "Peningkatan Pencarian",
      summary: "Pencarian film kini lebih cepat dan akurat.",
      changes: [
        {
          type: "perf",
          title: "Pencarian Lebih Cepat",
          description: "Hasil pencarian muncul lebih instan saat mengetik.",
        },
      ],
    });
    assert.ok(valid);
    assert.equal(valid.changes[0].type, "perf");

    assert.equal(normalizeGeminiPayload({ title: "", summary: "x", changes: [] }), null);
  });

  it("falls back deterministically when GEMINI_API_KEY is absent", async () => {
    const result = await generateReleaseNotes({
      version: "2.13.15",
      bumpType: "patch",
      relevantCommits: [
        {
          subject: "fix(chat): prevent duplicate unread badge",
          classified: {
            type: "fix",
            description: "prevent duplicate unread badge",
          },
        },
      ],
      apiKey: "",
    });

    assert.equal(result.source, "fallback");
    assert.equal(result.changes.length, 1);
    assert.equal(result.changes[0].type, "fix");

    const directFallback = buildFallbackChangelog([], "2.13.15");
    assert.equal(directFallback.changes.length, 1);
  });

  it("parses fenced JSON from Gemini API and sends key via header", async () => {
    let capturedUrl = "";
    let capturedHeaders = {};

    const mockFetch = async (url, init) => {
      capturedUrl = String(url);
      capturedHeaders = init?.headers ?? {};
      return {
        ok: true,
        status: 200,
        json: async () => ({
          candidates: [
            {
              content: {
                parts: [
                  {
                    text: '```json\n{"title":"Pembaruan Pencarian","summary":"Pencarian judul kini jauh lebih responsif.","changes":[{"type":"perf","title":"Pencarian Instan","description":"Hasil pencarian tampil lebih cepat saat mengetik."}]}\n```',
                  },
                ],
              },
            },
          ],
        }),
      };
    };

    const result = await generateReleaseNotes({
      version: "2.13.15",
      bumpType: "patch",
      relevantCommits: [
        {
          subject: "perf(search): debounce query calls",
          classified: { type: "perf", description: "debounce query calls" },
        },
      ],
      apiKey: "test-secret-key",
      fetchImpl: mockFetch,
    });

    assert.equal(result.source, "gemini");
    assert.equal(result.title, "Pembaruan Pencarian");
    assert.equal(capturedHeaders["x-goog-api-key"], "test-secret-key");
    assert.doesNotMatch(capturedUrl, /test-secret-key/);
  });

  it("falls back cleanly when Gemini API fails or returns HTTP error", async () => {
    const calledUrls = [];
    const failingFetch = async (url) => {
      calledUrls.push(String(url));
      return { ok: false, status: 503 };
    };

    const result = await generateReleaseNotes({
      version: "2.13.15",
      bumpType: "patch",
      relevantCommits: [
        {
          subject: "fix(ui): align modal close button",
          classified: { type: "fix", description: "align modal close button" },
        },
      ],
      apiKey: "test-secret-key",
      fetchImpl: failingFetch,
    });

    assert.equal(result.source, "fallback");
    assert.equal(result.changes.length, 1);
    assert.equal(calledUrls.length, 3);
  });

  it("falls back to backup 1 (gemini-3.8-flash) when primary returns HTTP 503", async () => {
    const calledModels = [];
    const mockFetch = async (url) => {
      const urlStr = String(url);
      calledModels.push(urlStr);

      if (urlStr.includes("gemini-3.5-flash-lite")) {
        return { ok: false, status: 503 };
      }

      return {
        ok: true,
        status: 200,
        json: async () => ({
          candidates: [
            {
              content: {
                parts: [
                  {
                    text: JSON.stringify({
                      title: "Faster Discovery Feed",
                      summary: "Browsing movies and shows is now smoother.",
                      changes: [
                        {
                          type: "perf",
                          title: "Smoother Feed Loading",
                          description: "Media cards load faster while scrolling.",
                        },
                      ],
                    }),
                  },
                ],
              },
            },
          ],
        }),
      };
    };

    const result = await generateReleaseNotes({
      version: "2.13.16",
      bumpType: "patch",
      relevantCommits: [
        {
          subject: "perf(feed): optimize card rendering",
          classified: { type: "perf", description: "optimize card rendering" },
        },
      ],
      apiKey: "test-secret-key",
      fetchImpl: mockFetch,
    });

    assert.equal(result.source, "gemini");
    assert.equal(result.model, "gemini-3.8-flash");
    assert.equal(calledModels.length, 2);
    assert.match(calledModels[0], /gemini-3\.5-flash-lite/);
    assert.match(calledModels[1], /gemini-3\.8-flash/);
  });

  it("falls back to backup 2 (gemini-3.1-flash-lite) when primary and backup 1 fail", async () => {
    const calledModels = [];
    const mockFetch = async (url) => {
      const urlStr = String(url);
      calledModels.push(urlStr);

      if (urlStr.includes("gemini-3.5-flash-lite")) {
        throw new Error("network timeout");
      }
      if (urlStr.includes("gemini-3.8-flash")) {
        return { ok: false, status: 503 };
      }

      return {
        ok: true,
        status: 200,
        json: async () => ({
          candidates: [
            {
              content: {
                parts: [
                  {
                    text: JSON.stringify({
                      title: "Watchlist Reliability Update",
                      summary: "Improved stability when managing your watchlist.",
                      changes: [
                        {
                          type: "fix",
                          title: "Reliable Watchlist Sync",
                          description: "Saved items now update consistently across views.",
                        },
                      ],
                    }),
                  },
                ],
              },
            },
          ],
        }),
      };
    };

    const result = await generateReleaseNotes({
      version: "2.13.17",
      bumpType: "patch",
      relevantCommits: [
        {
          subject: "fix(watchlist): sync state after toggle",
          classified: { type: "fix", description: "sync state after toggle" },
        },
      ],
      apiKey: "test-secret-key",
      fetchImpl: mockFetch,
    });

    assert.equal(result.source, "gemini");
    assert.equal(result.model, "gemini-3.1-flash-lite");
    assert.equal(calledModels.length, 3);
    assert.match(calledModels[2], /gemini-3\.1-flash-lite/);
  });

  it("stops retrying immediately on HTTP 401/403 authentication errors", async () => {
    let callCount = 0;
    const authFailFetch = async () => {
      callCount += 1;
      return { ok: false, status: 401 };
    };

    const result = await generateReleaseNotes({
      version: "2.13.18",
      bumpType: "patch",
      relevantCommits: [
        {
          subject: "fix(auth): handle expired token",
          classified: { type: "fix", description: "handle expired token" },
        },
      ],
      apiKey: "invalid-key",
      fetchImpl: authFailFetch,
    });

    assert.equal(result.source, "fallback");
    assert.equal(callCount, 1);
  });
});
