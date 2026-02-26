import { roles } from "@/data/roles";
import { getRoleCounts, getEnrichedSkills } from "@/data";
import Link from "next/link";

export default function Home() {
  const counts = getRoleCounts();
  const totalSkills = getEnrichedSkills().length;

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--bg)]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold">
            <span className="text-2xl">⚡</span>
            <span className="bg-gradient-to-r from-purple-400 to-violet-500 bg-clip-text text-transparent">
              SkillHub
            </span>
          </Link>
          <div className="text-sm text-[var(--text-muted)]">
            <span className="font-semibold text-[var(--text)]">{totalSkills}</span> skills ·{" "}
            <span className="font-semibold text-[var(--text)]">{roles.length}</span> roles
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[var(--border)] px-6 py-20 text-center">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(124,58,237,0.15),transparent_70%)]" />
        <h1 className="relative text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
          Find the right AI agent skill
          <br />
          <span className="bg-gradient-to-r from-purple-400 via-violet-400 to-indigo-400 bg-clip-text text-transparent">
            for your role
          </span>
        </h1>
        <p className="relative mx-auto mt-5 max-w-2xl text-lg text-[var(--text-muted)]">
          Stop scrolling through hundreds of skills. Pick your role, get exactly what you need.
        </p>
      </section>

      {/* Role Grid */}
      <main className="mx-auto max-w-7xl px-6 py-12">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-2xl font-bold">Browse by Role</h2>
          <p className="text-sm text-[var(--text-muted)]">Click a role to see matching skills</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {roles.map((role) => (
            <Link
              key={role.id}
              href={`/role/${role.id}`}
              className="group relative overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-6 transition-all duration-200 hover:border-[var(--border-hover)] hover:bg-[var(--bg-card-hover)] hover:shadow-lg hover:shadow-purple-500/5"
            >
              <div
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100"
                style={{
                  background: `radial-gradient(circle at top right, ${role.color}10, transparent 70%)`,
                }}
              />
              <div className="relative">
                <div className="mb-3 text-3xl">{role.icon}</div>
                <h3 className="mb-1 text-lg font-semibold">{role.name}</h3>
                <p className="mb-4 line-clamp-2 text-sm text-[var(--text-muted)]">
                  {role.description}
                </p>
                <div className="flex items-center justify-between">
                  <span
                    className="rounded-full px-3 py-1 text-xs font-medium"
                    style={{
                      backgroundColor: `${role.color}18`,
                      color: role.color,
                    }}
                  >
                    {counts[role.id] || 0} skills
                  </span>
                  <span className="text-xs text-[var(--text-dim)] transition-colors group-hover:text-[var(--accent)]">
                    View →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-[var(--border)] px-6 py-8 text-center text-sm text-[var(--text-muted)]">
        Skills sourced from{" "}
        <a href="https://clawhub.ai" target="_blank" className="text-[var(--accent)] hover:underline">
          ClawHub
        </a>{" "}
        · Built for the{" "}
        <a href="https://github.com/openclaw/clawhub" target="_blank" className="text-[var(--accent)] hover:underline">
          OpenClaw
        </a>{" "}
        ecosystem
      </footer>
    </div>
  );
}
