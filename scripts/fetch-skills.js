#!/usr/bin/env node

/**
 * fetch-skills.js
 * Fetches ALL skills from ClawHub API (list only, no per-skill detail) and writes to CSV.
 * Usage: node fetch-skills.js [output.csv]
 */

const fs = require("fs");
const path = require("path");

const BASE_URL = "https://wry-manatee-359.convex.site";
const LIST_ENDPOINT = "/api/v1/skills";
const PAGE_SIZE = 200;
const OUTPUT = process.argv[2] || path.join(__dirname, "skills-data.csv");

async function fetchPage(cursor, retries = 3) {
  const params = new URLSearchParams({
    limit: PAGE_SIZE.toString(),
    sort: "downloads",
  });
  if (cursor) params.set("cursor", cursor);

  const url = `${BASE_URL}${LIST_ENDPOINT}?${params}`;
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url);
      if (res.status === 500 && attempt < retries) {
        console.log(` ⚠ 500 error, retrying (${attempt}/${retries})...`);
        await new Promise((r) => setTimeout(r, 2000 * attempt));
        continue;
      }
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`);
      return res.json();
    } catch (err) {
      if (attempt === retries) throw err;
      console.log(` ⚠ ${err.message}, retrying (${attempt}/${retries})...`);
      await new Promise((r) => setTimeout(r, 2000 * attempt));
    }
  }
}

function escapeCSV(val) {
  if (val === null || val === undefined) return "";
  const str = String(val);
  if (str.includes(",") || str.includes('"') || str.includes("\n")) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function formatDate(ts) {
  if (!ts) return "";
  return new Date(ts).toISOString().split("T")[0];
}

async function main() {
  console.log("🔍 Fetching all skills from ClawHub API...\n");

  const allSkills = [];
  let cursor = undefined;
  let page = 0;

  while (true) {
    page++;
    process.stdout.write(`📄 Page ${page}...`);
    const data = await fetchPage(cursor);
    allSkills.push(...data.items);
    console.log(` ${data.items.length} skills (total: ${allSkills.length})`);

    if (!data.nextCursor || data.items.length === 0) break;
    cursor = data.nextCursor;
    await new Promise((r) => setTimeout(r, 500));
  }

  console.log(`\n✅ Fetched ${allSkills.length} skills total.\n`);

  // Deduplicate by slug
  const seen = new Set();
  const unique = allSkills.filter((s) => {
    if (seen.has(s.slug)) return false;
    seen.add(s.slug);
    return true;
  });
  console.log(`📋 ${unique.length} unique skills after dedup.\n`);

  // Write CSV
  const headers = [
    "slug",
    "display_name",
    "summary",
    "latest_version",
    "downloads",
    "stars",
    "installs_all_time",
    "installs_current",
    "comments",
    "num_versions",
    "tags",
    "os",
    "created_at",
    "updated_at",
    "latest_changelog",
    "clawhub_url",
    "install_command",
    "role",
  ];

  const rows = unique.map((s) => {
    const tags = s.tags
      ? Object.keys(s.tags).filter((t) => t !== "latest").join("; ")
      : "";
    const os = s.metadata?.os ? s.metadata.os.join("; ") : "";

    return [
      s.slug,
      s.displayName || s.slug,
      s.summary || "",
      s.latestVersion?.version || s.tags?.latest || "",
      s.stats?.downloads || 0,
      s.stats?.stars || 0,
      s.stats?.installsAllTime || 0,
      s.stats?.installsCurrent || 0,
      s.stats?.comments || 0,
      s.stats?.versions || 0,
      tags,
      os,
      formatDate(s.createdAt),
      formatDate(s.updatedAt),
      s.latestVersion?.changelog || "",
      `https://clawhub.ai/skill/${s.slug}`,
      `clawhub install ${s.slug}`,
      "",
    ].map(escapeCSV);
  });

  const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
  fs.writeFileSync(OUTPUT, csv, "utf-8");
  console.log(`📊 CSV written to: ${OUTPUT}`);
  console.log(`   ${unique.length} skills × ${headers.length} columns\n`);

  // Also write JSON
  const jsonPath = OUTPUT.replace(/\.csv$/, ".json");
  fs.writeFileSync(jsonPath, JSON.stringify(unique, null, 2), "utf-8");
  console.log(`📦 JSON written to: ${jsonPath}`);
}

main().catch((err) => {
  console.error("❌ Error:", err.message);
  process.exit(1);
});
