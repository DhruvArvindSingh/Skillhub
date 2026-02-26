"use client";

import { useState, useMemo } from "react";
import { SkillWithRoles } from "@/data/types";
import SkillCard from "./SkillCard";
import SkillModal from "./SkillModal";

type SortKey = "downloads" | "stars" | "newest" | "updated" | "name";

interface SkillListProps {
  initialSkills: SkillWithRoles[];
  roleColor: string;
}

export default function SkillList({ initialSkills, roleColor }: SkillListProps) {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<SortKey>("downloads");
  const [selectedSkill, setSelectedSkill] = useState<SkillWithRoles | null>(null);

  const filtered = useMemo(() => {
    let list = initialSkills;
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((s) => {
        const text = `${s.name} ${s.summary} ${s.slug} ${s.tags.join(" ")}`.toLowerCase();
        return text.includes(q);
      });
    }
    const sorted = [...list];
    switch (sort) {
      case "downloads":
        sorted.sort((a, b) => b.downloads - a.downloads);
        break;
      case "stars":
        sorted.sort((a, b) => b.stars - a.stars);
        break;
      case "newest":
        sorted.sort((a, b) => b.createdAt - a.createdAt);
        break;
      case "updated":
        sorted.sort((a, b) => b.updatedAt - a.updatedAt);
        break;
      case "name":
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }
    return sorted;
  }, [initialSkills, search, sort]);

  return (
    <>
      {/* Toolbar */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-dim)]"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            type="text"
            placeholder="Filter skills..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] py-2.5 pl-10 pr-4 text-sm text-[var(--text)] placeholder-[var(--text-dim)] outline-none transition-colors focus:border-[var(--accent)]"
          />
        </div>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as SortKey)}
          className="cursor-pointer rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm text-[var(--text)] outline-none transition-colors focus:border-[var(--accent)]"
        >
          <option value="downloads">Most Downloaded</option>
          <option value="stars">Most Starred</option>
          <option value="newest">Newest</option>
          <option value="updated">Recently Updated</option>
          <option value="name">A → Z</option>
        </select>
      </div>

      {/* Results count */}
      <p className="mb-4 text-sm text-[var(--text-dim)]">
        Showing {filtered.length} of {initialSkills.length} skills
      </p>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <span className="text-4xl">🔍</span>
          <p className="mt-3 text-lg font-medium text-[var(--text-muted)]">No skills found</p>
          <p className="text-sm text-[var(--text-dim)]">Try a different search term</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((skill) => (
            <SkillCard
              key={skill.slug}
              skill={skill}
              roleColor={roleColor}
              onClick={() => setSelectedSkill(skill)}
            />
          ))}
        </div>
      )}

      {/* Modal */}
      {selectedSkill && (
        <SkillModal
          skill={selectedSkill}
          roleColor={roleColor}
          onClose={() => setSelectedSkill(null)}
        />
      )}
    </>
  );
}
