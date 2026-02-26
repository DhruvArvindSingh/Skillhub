"use client";

import { useEffect } from "react";
import { SkillWithRoles } from "@/data/types";
import { roles } from "@/data/roles";

interface SkillModalProps {
  skill: SkillWithRoles;
  roleColor: string;
  onClose: () => void;
}

function formatDate(ts: number): string {
  return new Date(ts).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function formatNumber(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return n.toString();
}

export default function SkillModal({ skill, roleColor, onClose }: SkillModalProps) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const matchedRoles = roles.filter((r) => skill.roleIds.includes(r.id));

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
        >
          ✕
        </button>

        <div className="p-8">
          {/* Header */}
          <div className="mb-6">
            <div className="mb-1 flex items-center gap-3">
              <h2 className="text-2xl font-bold">{skill.name}</h2>
              <span className="rounded-md bg-[var(--bg-surface)] px-2.5 py-0.5 text-xs text-[var(--text-dim)]">
                v{skill.version}
              </span>
            </div>
            <p className="text-sm text-[var(--text-dim)]">
              <code className="rounded bg-[var(--bg-surface)] px-1.5 py-0.5 text-xs">{skill.slug}</code>
            </p>
          </div>

          {/* Summary */}
          <div className="mb-6">
            <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-dim)]">
              Description
            </h4>
            <p className="text-sm leading-relaxed text-[var(--text-muted)]">{skill.summary}</p>
          </div>

          {/* Stats Grid */}
          <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: "Downloads", value: formatNumber(skill.downloads), icon: "📥" },
              { label: "Stars", value: skill.stars.toString(), icon: "⭐" },
              { label: "Versions", value: skill.versions.toString(), icon: "📦" },
              { label: "Comments", value: skill.comments.toString(), icon: "💬" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-lg border border-[var(--border)] bg-[var(--bg-surface)] p-3 text-center"
              >
                <span className="text-lg">{stat.icon}</span>
                <p className="mt-1 text-lg font-bold">{stat.value}</p>
                <p className="text-[10px] uppercase tracking-wider text-[var(--text-dim)]">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Dates */}
          <div className="mb-6 flex flex-wrap gap-4 text-sm text-[var(--text-muted)]">
            <div>
              <span className="text-[var(--text-dim)]">Created:</span>{" "}
              {formatDate(skill.createdAt)}
            </div>
            <div>
              <span className="text-[var(--text-dim)]">Updated:</span>{" "}
              {formatDate(skill.updatedAt)}
            </div>
            {skill.installs > 0 && (
              <div>
                <span className="text-[var(--text-dim)]">Installs:</span>{" "}
                {formatNumber(skill.installs)}
              </div>
            )}
          </div>

          {/* Platforms */}
          {skill.os.length > 0 && (
            <div className="mb-6">
              <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-dim)]">
                Platforms
              </h4>
              <div className="flex flex-wrap gap-2">
                {skill.os.map((o) => (
                  <span
                    key={o}
                    className="rounded-full border border-[var(--border)] bg-[var(--bg-surface)] px-3 py-1 text-xs"
                  >
                    {o === "darwin" || o === "macos"
                      ? "🍎 macOS"
                      : o === "linux"
                        ? "🐧 Linux"
                        : o === "win32" || o === "windows"
                          ? "🪟 Windows"
                          : o}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Tags */}
          {skill.tags.length > 0 && (
            <div className="mb-6">
              <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-dim)]">
                Tags
              </h4>
              <div className="flex flex-wrap gap-2">
                {skill.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full px-3 py-1 text-xs font-medium"
                    style={{
                      backgroundColor: `${roleColor}15`,
                      color: `${roleColor}`,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Roles */}
          {matchedRoles.length > 0 && (
            <div className="mb-6">
              <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-dim)]">
                Relevant Roles
              </h4>
              <div className="flex flex-wrap gap-2">
                {matchedRoles.map((r) => (
                  <span
                    key={r.id}
                    className="rounded-full border border-[var(--border)] bg-[var(--bg-surface)] px-3 py-1 text-xs"
                  >
                    {r.icon} {r.name}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Changelog */}
          {skill.changelog && (
            <div className="mb-6">
              <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-dim)]">
                Latest Changelog
              </h4>
              <div className="max-h-40 overflow-y-auto rounded-lg border border-[var(--border)] bg-[var(--bg)] p-4 text-xs leading-relaxed text-[var(--text-muted)]">
                <pre className="whitespace-pre-wrap font-[inherit]">{skill.changelog}</pre>
              </div>
            </div>
          )}

          {/* Install + ClawHub link */}
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="flex-1 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 py-3">
              <p className="mb-1 text-[10px] uppercase tracking-wider text-[var(--text-dim)]">Install</p>
              <code className="text-sm text-[var(--accent)]">clawhub install {skill.slug}</code>
            </div>
            <a
              href={`https://clawhub.ai/skill/${skill.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
            >
              View on ClawHub ↗
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
