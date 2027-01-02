/**
 * Gemini Changelog Generator with Ordered Backup Models & Deterministic English Fallback
 * Zero external dependencies — uses native Node.js fetch.
 */

const VALID_CHANGE_TYPES = new Set(["feat", "fix", "perf", "refactor", "ui"]);

export const GEMINI_MODELS = [
  "gemini-3.5-flash-lite", // Primary: low latency
  "gemini-3.8-flash", // Backup 1: workhorse model with separate capacity pool
  "gemini-3.1-flash-lite", // Backup 2: previous Flash-Lite variant
];

/**
 * Builds the Gemini generateContent endpoint URL for a specific model.
 * @param {string} model
 * @returns {string}
 */
function buildGeminiEndpoint(model) {
  return `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;
}

const TYPE_LABELS_EN = {
  feat: "New Feature",
  ui: "UI Improvement",
  perf: "Performance Improvement",
  fix: "Bug Fix",
  refactor: "System Enhancement",
};

/**
 * Capitalizes the first character of a string.
 * @param {string} value
 * @returns {string}
 */
function capitalize(value) {
  if (!value) return "";
  return value.charAt(0).toUpperCase() + value.slice(1);
}

/**
 * Strips raw conventional commit prefixes and cleans text for end users.
 * @param {string} text
 * @returns {string}
 */
function cleanCommitDescription(text) {
  return String(text ?? "")
    .replace(/\s*\(#\d+\)\s*$/, "")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Builds a deterministic English changelog without calling external APIs.
 * @param {Array<{ subject: string, classified: { type: "feat" | "fix" | "perf" | "refactor" | "ui", description: string } }>} relevantCommits
 * @param {string} version
 * @returns {{ title: string, summary: string, changes: Array<{ type: "feat" | "fix" | "perf" | "refactor" | "ui", title: string, description: string }>, source: "fallback" }}
 */
export function buildFallbackChangelog(relevantCommits, version) {
  const changes = [];
  const seen = new Set();

  for (const item of relevantCommits) {
    const type = VALID_CHANGE_TYPES.has(item.classified?.type)
      ? item.classified.type
      : "fix";
    const cleaned = cleanCommitDescription(
      item.classified?.description || item.subject
    );
    if (!cleaned) continue;

    const dedupeKey = `${type}:${cleaned.toLowerCase()}`;
    if (seen.has(dedupeKey)) continue;
    seen.add(dedupeKey);

    const label = TYPE_LABELS_EN[type] ?? "Update";
    const shortTitle =
      cleaned.length > 60 ? `${cleaned.slice(0, 57).trim()}...` : cleaned;

    changes.push({
      type,
      title: capitalize(shortTitle),
      description: `${label}: ${capitalize(cleaned)}.`,
    });
  }

  if (changes.length === 0) {
    changes.push({
      type: "refactor",
      title: "App Updates & Maintenance",
      description:
        "Stability and usability improvements across the application.",
    });
  }

  const hasFeat = changes.some((c) => c.type === "feat");
  const hasPerf = changes.some((c) => c.type === "perf");
  const hasUi = changes.some((c) => c.type === "ui");

  let title = "Daily Updates & Fixes";
  if (hasFeat) {
    title = "New Features & Experience Improvements";
  } else if (hasPerf) {
    title = "Performance & Stability Improvements";
  } else if (hasUi) {
    title = "UI & Stability Improvements";
  }

  const summary = `Version ${version} brings ${changes.length} ${changes.length === 1 ? "improvement and fix" : "improvements and fixes"} for a smoother browsing and watching experience.`;

  return {
    title,
    summary,
    changes: changes.slice(0, 10),
    source: "fallback",
  };
}

/**
 * Validates and normalizes parsed Gemini JSON response.
 * @param {unknown} raw
 * @returns {{ title: string, summary: string, changes: Array<{ type: "feat" | "fix" | "perf" | "refactor" | "ui", title: string, description: string }> } | null}
 */
export function normalizeGeminiPayload(raw) {
  if (!raw || typeof raw !== "object") return null;
  const obj = /** @type {Record<string, unknown>} */ (raw);

  const title = typeof obj.title === "string" ? obj.title.trim() : "";
  const summary = typeof obj.summary === "string" ? obj.summary.trim() : "";
  const rawChanges = Array.isArray(obj.changes) ? obj.changes : [];

  if (!title || !summary || rawChanges.length === 0) return null;

  const changes = [];
  for (const item of rawChanges) {
    if (!item || typeof item !== "object") continue;
    const rec = /** @type {Record<string, unknown>} */ (item);
    const rawType = typeof rec.type === "string" ? rec.type.trim() : "fix";
    const type = VALID_CHANGE_TYPES.has(rawType)
      ? /** @type {"feat" | "fix" | "perf" | "refactor" | "ui"} */ (rawType)
      : "fix";
    const itemTitle = typeof rec.title === "string" ? rec.title.trim() : "";
    const description =
      typeof rec.description === "string" ? rec.description.trim() : "";

    if (!itemTitle || !description) continue;
    changes.push({ type, title: itemTitle, description });
  }

  if (changes.length === 0) return null;

  return { title, summary, changes };
}

/**
 * Generates user-friendly English release notes using Gemini 3 family models
 * in priority order, falling back deterministically if API key is absent or all models fail.
 *
 * @param {{
 *   version: string,
 *   bumpType: "major" | "minor" | "patch",
 *   relevantCommits: Array<{ hash?: string, subject: string, body?: string, classified: { type: "feat" | "fix" | "perf" | "refactor" | "ui", description: string } }>,
 *   diffStat?: string,
 *   apiKey?: string,
 *   models?: readonly string[],
 *   fetchImpl?: typeof fetch,
 * }} options
 * @returns {Promise<{ title: string, summary: string, changes: Array<{ type: "feat" | "fix" | "perf" | "refactor" | "ui", title: string, description: string }>, source: "gemini" | "fallback", model?: string }>}
 */
export async function generateReleaseNotes({
  version,
  bumpType,
  relevantCommits,
  diffStat = "",
  apiKey = process.env.GEMINI_API_KEY,
  models = GEMINI_MODELS,
  fetchImpl = fetch,
}) {
  if (!apiKey || !apiKey.trim()) {
    return buildFallbackChangelog(relevantCommits, version);
  }

  const commitLines = relevantCommits
    .map(
      (c, idx) =>
        `${idx + 1}. [${c.classified.type}] ${c.subject}${c.body ? `\n   Details: ${c.body}` : ""}`
    )
    .join("\n");

  const prompt = `You are a release notes writer for the Popcorn Vision web application (a movie & TV show discovery, watchlist, viewing diary, rating, and community platform).

Your task: analyze the following commit list and diff summary for release version ${version} (${bumpType}), and generate release notes in **English** that are natural, concise, warm, and end-user oriented.

STRICT RULES:
1. DO NOT mention internal technical terms such as library/framework names (Next.js, React, Convex, Zustand, nuqs, Tailwind, ESLint, TypeScript), file/function/hook names, database queries, AST, or code implementation details.
2. Focus on real user-facing benefits (for example: "Faster page loading", "Improved watchlist layout", "Added a new feature...").
3. Use \`type\` categories only from this list: "feat", "fix", "perf", "refactor", "ui".
4. Return ONLY valid JSON matching this schema:
{
  "title": "Short release title (max 7 words)",
  "summary": "1-2 sentence summary for end users.",
  "changes": [
    {
      "type": "feat|fix|perf|refactor|ui",
      "title": "Short change title (max 6 words)",
      "description": "Brief explanation of the user benefit (1 clear sentence)."
    }
  ]
}

Commit List:
${commitLines}

Changed Files Summary:
${diffStat || "(not available)"}`;

  for (const model of models) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 25000);

    try {
      const response = await fetchImpl(buildGeminiEndpoint(model), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey.trim(),
        },
        signal: controller.signal,
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.3,
            responseMimeType: "application/json",
          },
        }),
      });

      if (!response.ok) {
        console.warn(
          `[gemini-changelog] Model ${model} returned HTTP ${response.status}.`
        );
        if (response.status === 401 || response.status === 403) {
          break;
        }
        continue;
      }

      const data = await response.json();
      const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
      const text = rawText
        .trim()
        .replace(/^```(?:json)?\s*/i, "")
        .replace(/\s*```$/, "");

      if (!text) {
        console.warn(
          `[gemini-changelog] Empty response from model ${model}.`
        );
        continue;
      }

      const parsed = JSON.parse(text);
      const normalized = normalizeGeminiPayload(parsed);
      if (!normalized) {
        console.warn(
          `[gemini-changelog] Invalid JSON schema from model ${model}.`
        );
        continue;
      }

      return {
        ...normalized,
        source: "gemini",
        model,
      };
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      console.warn(
        `[gemini-changelog] Model ${model} failed (${message}).`
      );
    } finally {
      clearTimeout(timeoutId);
    }
  }

  console.warn(
    "[gemini-changelog] All Gemini models unavailable; using deterministic fallback."
  );
  return buildFallbackChangelog(relevantCommits, version);
}
