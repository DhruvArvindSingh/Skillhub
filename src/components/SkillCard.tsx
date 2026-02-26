"use client";

import { SkillWithRoles } from "@/data/types";

interface SkillCardProps {
  skill: SkillWithRoles;
  roleColor: string;
  onClick: () => void;
}

function formatNumber(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return n.toString();
}

function timeAgo(ts: number): string {
  const diff = Date.now() - ts;
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  return `${months}mo ago`;
}

export default function SkillCard({ skill, roleColor, onClick }: SkillCardProps) {
  return (
    <button
      onClick={onClick}
      className="group relative flex flex-col overflow-hidden rounded-2xl glass glass-hover p-6 text-left transition-all duration-300 min-h-[240px]"
      style={{
        "--glow": `${roleColor}30`,
      } as React.CSSProperties}
    >
      {/* Background Glow */}
      <div
        className="pointer-events-none absolute -top-20 -right-20 h-40 w-40 blur-[50px] opacity-10 transition-opacity duration-500 group-hover:opacity-40"
        style={{ background: roleColor }}
      />

      <div className="relative z-10 flex flex-1 flex-col w-full">
        {/* Title row */}
        <div className="mb-3 flex items-start justify-between gap-3">
          <h3 className="text-xl font-bold tracking-tight text-white line-clamp-1">{skill.name}</h3>
          <span className="shrink-0 rounded-full border border-white/10 bg-white/5 backdrop-blur-md px-2.5 py-1 text-[10px] font-bold tracking-wider text-[var(--text-muted)] uppercase">
            v{skill.version}
          </span>
        </div>

        {/* Summary */}
        <p className="mb-5 line-clamp-3 w-full text-sm leading-relaxed text-[var(--text-muted)]">
          {skill.summary}
        </p>

        <div className="flex-1" />

        {/* Tags */}
        {skill.tags.length > 0 && (
          <div className="mb-4 flex flex-wrap gap-2">
            {skill.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="rounded-lg border border-white/5 px-2 py-1 text-[10px] font-bold uppercase tracking-wider backdrop-blur-sm"
                style={{
                  backgroundColor: `${roleColor}15`,
                  color: roleColor,
                }}
              >
                {tag}
              </span>
            ))}
            {skill.tags.length > 3 && (
              <span className="rounded-lg border border-white/5 bg-white/5 px-2 py-1 text-[10px] font-bold text-[var(--text-muted)] backdrop-blur-sm">
                +{skill.tags.length - 3}
              </span>
            )}
          </div>
        )}

        {/* Stats row */}
        <div className="flex w-full items-center justify-between border-t border-white/10 pt-4 text-xs font-semibold text-[var(--text-dim)]">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 transition-colors group-hover:text-cyan-400" title="Downloads">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              {formatNumber(skill.downloads)}
            </span>
            <span className="flex items-center gap-1.5 transition-colors group-hover:text-amber-400" title="Stars">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
              {skill.stars}
            </span>
          </div>
          <span className="text-[10px] uppercase tracking-wider opacity-60">{timeAgo(skill.updatedAt)}</span>
        </div>
      </div>
    </button>
  );
}
