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
      className="group relative flex flex-col overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-5 text-left transition-all duration-200 hover:border-[var(--border-hover)] hover:bg-[var(--bg-card-hover)] hover:shadow-lg hover:shadow-purple-500/5"
    >
      {/* Title row */}
      <div className="mb-2 flex items-start justify-between gap-2">
        <h3 className="text-base font-semibold leading-tight">{skill.name}</h3>
        <span className="shrink-0 rounded-md bg-[var(--bg-surface)] px-2 py-0.5 text-xs text-[var(--text-dim)]">
          v{skill.version}
        </span>
      </div>

      {/* Summary */}
      <p className="mb-4 line-clamp-3 flex-1 text-sm leading-relaxed text-[var(--text-muted)]">
        {skill.summary}
      </p>

      {/* Tags */}
      {skill.tags.length > 0 && (
        <div className="mb-3 flex flex-wrap gap-1.5">
          {skill.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="rounded-full px-2 py-0.5 text-[10px] font-medium"
              style={{
                backgroundColor: `${roleColor}12`,
                color: `${roleColor}cc`,
              }}
            >
              {tag}
            </span>
          ))}
          {skill.tags.length > 4 && (
            <span className="rounded-full bg-[var(--bg-surface)] px-2 py-0.5 text-[10px] text-[var(--text-dim)]">
              +{skill.tags.length - 4}
            </span>
          )}
        </div>
      )}

      {/* Stats row */}
      <div className="flex items-center gap-4 border-t border-[var(--border)] pt-3 text-xs text-[var(--text-dim)]">
        <span className="flex items-center gap-1" title="Downloads">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          {formatNumber(skill.downloads)}
        </span>
        <span className="flex items-center gap-1" title="Stars">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
          {skill.stars}
        </span>
        <span className="flex items-center gap-1" title="Versions">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 20V10" />
            <path d="M18 20V4" />
            <path d="M6 20v-4" />
          </svg>
          {skill.versions}
        </span>
        {skill.os.length > 0 && (
          <span className="flex items-center gap-1" title={`Platforms: ${skill.os.join(", ")}`}>
            💻 {skill.os.length}
          </span>
        )}
        <span className="ml-auto">{timeAgo(skill.updatedAt)}</span>
      </div>
    </button>
  );
}
