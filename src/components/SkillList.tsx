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
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between z-20 relative">
        <div className="relative flex-1 max-w-md group">
          <div className="absolute -inset-0.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 opacity-0 blur transition duration-500 group-focus-within:opacity-30"></div>
          <div className="relative flex items-center">
            <svg
              className="absolute left-4 text-[var(--text-dim)]"
              width="18"
              height="18"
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
              placeholder="Search skills by name or tag..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-white/5 py-3.5 pl-12 pr-4 text-sm font-medium text-white placeholder-[var(--text-dim)] backdrop-blur-md transition-all focus:border-cyan-400/50 focus:bg-white/10 focus:outline-none"
            />
          </div>
        </div>

        <div className="relative group min-w-[200px]">
          <div className="absolute -inset-0.5 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 blur transition duration-500 group-hover:opacity-20 group-focus-within:opacity-20"></div>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            className="cursor-pointer appearance-none w-full rounded-xl border border-white/10 bg-white/5 px-5 py-3.5 text-sm font-medium text-white backdrop-blur-md transition-all hover:bg-white/10 focus:border-purple-400/50 focus:bg-white/10 focus:outline-none"
            style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='rgba(255,255,255,0.5)' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 1rem center' }}
          >
            <option value="downloads" className="bg-[#030014] text-white">Most Downloaded</option>
            <option value="stars" className="bg-[#030014] text-white">Most Starred</option>
            <option value="newest" className="bg-[#030014] text-white">Newest</option>
            <option value="updated" className="bg-[#030014] text-white">Recently Updated</option>
            <option value="name" className="bg-[#030014] text-white">A → Z</option>
          </select>
        </div>
      </div>

      {/* Results count */}
      <div className="mb-6 flex items-center justify-between">
        <p className="text-sm font-medium text-[var(--text-dim)]">
          Showing <span className="text-white">{filtered.length}</span> of {initialSkills.length} skills
        </p>
        <div className="h-px w-full max-w-[calc(100%-150px)] bg-gradient-to-r from-white/10 to-transparent hidden sm:block" />
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center glass rounded-3xl border-dashed border-white/10">
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-white/5 border border-white/10 shadow-[0_0_30px_rgba(255,255,255,0.05)] mb-6">
            <span className="text-4xl filter grayscale opacity-50">🔍</span>
          </div>
          <p className="text-xl font-bold text-white mb-2 tracking-tight">No matching skills found</p>
          <p className="text-sm text-[var(--text-muted)] max-w-sm">We couldn't find anything matching your current filters. Try adjusting your search term.</p>
          <button
            onClick={() => setSearch("")}
            className="mt-6 rounded-full bg-white/5 px-6 py-2 text-sm font-medium text-white border border-white/10 hover:bg-white/10 transition-colors"
          >
            Clear search
          </button>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
