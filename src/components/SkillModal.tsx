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
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-md p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[2rem] border border-white/10 bg-[#0a0a14]/90 shadow-[0_0_50px_rgba(0,0,0,0.5)] backdrop-blur-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Glow Effects within modal */}
        <div
          className="pointer-events-none absolute -top-40 -right-40 h-80 w-80 blur-[80px] opacity-20"
          style={{ background: roleColor }}
        />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-6 top-6 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white backdrop-blur-md transition-all hover:bg-white/10 hover:scale-105"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <div className="p-8 sm:p-12 relative z-10">
          {/* Header */}
          <div className="mb-8 pr-12">
            <div className="mb-3 flex items-center gap-4">
              <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">{skill.name}</h2>
              <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-sm font-bold text-cyan-300 backdrop-blur-md shadow-[0_0_15px_rgba(6,182,212,0.15)]">
                v{skill.version}
              </span>
            </div>
            <p className="text-sm">
              <code className="rounded border border-white/10 bg-white/5 px-2 py-1 font-mono text-cyan-400 backdrop-blur-md">{skill.slug}</code>
            </p>
          </div>

          {/* Intro Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
            <div className="md:col-span-2 space-y-6">
              <div>
                <h4 className="mb-3 text-xs font-bold uppercase tracking-widest text-[var(--text-dim)]">
                  Description
                </h4>
                <p className="text-base leading-relaxed text-[var(--text-muted)]">{skill.summary}</p>
              </div>

              {/* Tags */}
              {skill.tags.length > 0 && (
                <div>
                  <h4 className="mb-3 text-xs font-bold uppercase tracking-widest text-[var(--text-dim)]">
                    Tags
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {skill.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-white/5 px-3 py-1.5 text-xs font-bold tracking-wider uppercase"
                        style={{
                          backgroundColor: `${roleColor}15`,
                          color: roleColor,
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Stats sidebar */}
            <div className="space-y-4">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-md">
                <div className="space-y-4">
                  {[
                    { label: "Downloads", value: formatNumber(skill.downloads), icon: "📥" },
                    { label: "Stars", value: skill.stars.toString(), icon: "⭐" },
                    { label: "Installs", value: formatNumber(skill.installs || 0), icon: "⚡" },
                    { label: "Versions", value: skill.versions.toString(), icon: "📦" },
                  ].map((stat) => (
                    <div key={stat.label} className="flex items-center justify-between">
                      <span className="flex items-center gap-2 text-sm text-[var(--text-muted)]">
                        <span className="opacity-70">{stat.icon}</span> {stat.label}
                      </span>
                      <span className="font-bold text-white">{stat.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
            {/* Roles */}
            {matchedRoles.length > 0 && (
              <div>
                <h4 className="mb-3 text-xs font-bold uppercase tracking-widest text-[var(--text-dim)]">
                  Relevant Roles
                </h4>
                <div className="flex flex-wrap gap-2">
                  {matchedRoles.map((r) => (
                    <span
                      key={r.id}
                      className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm font-medium text-white shadow-sm"
                    >
                      <span className="text-xl">{r.icon}</span> {r.name}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Platforms & Dates */}
            <div className="space-y-6">
              {skill.os.length > 0 && (
                <div>
                  <h4 className="mb-3 text-xs font-bold uppercase tracking-widest text-[var(--text-dim)]">
                    Platforms
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {skill.os.map((o) => (
                      <span
                        key={o}
                        className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider"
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

              <div className="flex gap-6 text-sm">
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-widest text-[var(--text-dim)] mb-1">Created</span>
                  <span className="font-medium text-[var(--text-muted)]">{formatDate(skill.createdAt)}</span>
                </div>
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-widest text-[var(--text-dim)] mb-1">Updated</span>
                  <span className="font-medium text-[var(--text-muted)]">{formatDate(skill.updatedAt)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Changelog */}
          {skill.changelog && (
            <div className="mb-10">
              <h4 className="mb-3 text-xs font-bold uppercase tracking-widest text-[var(--text-dim)]">
                Latest Changelog
              </h4>
              <div className="max-h-40 overflow-y-auto rounded-2xl border border-white/10 bg-[#030014]/50 p-5 text-sm leading-relaxed text-[var(--text-muted)] shadow-inner">
                <pre className="whitespace-pre-wrap font-mono text-xs">{skill.changelog}</pre>
              </div>
            </div>
          )}

          {/* Action Footer */}
          <div className="flex flex-col gap-4 sm:flex-row p-6 rounded-2xl bg-gradient-to-r from-cyan-500/10 to-blue-600/10 border border-cyan-500/20 backdrop-blur-md">
            <div className="flex-1">
              <p className="mb-2 text-[10px] uppercase font-bold tracking-widest text-cyan-400">Install via CLI</p>
              <div className="flex items-center gap-3">
                <code className="text-lg font-bold text-white select-all">clawhub install {skill.slug}</code>
              </div>
            </div>
            <a
              href={`https://clawhub.ai/skill/${skill.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-4 text-sm font-black uppercase tracking-widest text-white shadow-[0_0_20px_rgba(6,182,212,0.3)] transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(6,182,212,0.5)]"
            >
              View on ClawHub ↗
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
