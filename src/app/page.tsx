import { roles } from "@/data/roles";
import { getRoleCounts, getEnrichedSkills } from "@/data";
import Link from "next/link";

export default function Home() {
  const counts = getRoleCounts();
  const totalSkills = getEnrichedSkills().length;

  return (
    <div className="min-h-screen flex flex-col items-center">
      {/* Dynamic Header */}
      <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-[#030014]/70 backdrop-blur-2xl transition-all">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/" className="group flex items-center gap-3 text-xl font-bold">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 shadow-[0_0_20px_rgba(34,211,238,0.4)] transition-transform group-hover:scale-105">
              <span className="text-xl text-white">⚡</span>
            </div>
            <span className="bg-gradient-to-r from-white to-white/60 bg-clip-text text-2xl text-transparent font-extrabold tracking-tight">
              SkillHub
            </span>
          </Link>
          <div className="flex items-center gap-4 text-sm font-medium">
            <div className="hidden sm:flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 backdrop-blur-md">
              <span className="text-white">{totalSkills}</span>
              <span className="text-[var(--text-muted)]">skills tracked</span>
            </div>
            <div className="hidden sm:flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 backdrop-blur-md">
              <span className="text-white">{roles.length}</span>
              <span className="text-[var(--text-muted)]">roles supported</span>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative w-full flex-col flex items-center justify-center overflow-hidden px-6 py-32 text-center hero-pattern">
        {/* Glow Effects */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-cyan-500/20 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-fuchsia-500/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center max-w-4xl mx-auto space-y-8">
          <div className="inline-flex h-9 items-center justify-center rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 text-sm font-medium text-cyan-300 backdrop-blur-md shadow-[0_0_20px_rgba(6,182,212,0.15)] animate-pulse-slow">
            <span className="mr-2 flex h-2 w-2 rounded-full bg-cyan-400 animate-ping"></span>
            Supercharge your AI Agent
          </div>

          <h1 className="text-5xl font-black tracking-tighter sm:text-7xl md:text-8xl flex flex-col gap-2">
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/70">
              Find the perfect skill
            </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 drop-shadow-lg p-2">
              for your role.
            </span>
          </h1>

          <p className="mx-auto max-w-2xl text-lg sm:text-xl text-[var(--text-muted)] leading-relaxed font-light">
            Skip the noise. Browse through curated, high-performance skills specifically tailored to match your exact professional needs.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button className="rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-4 text-sm font-bold text-white shadow-[0_0_30px_rgba(6,182,212,0.4)] transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(6,182,212,0.6)]">
              Explore Roles
            </button>
            <button className="rounded-full border border-white/10 bg-white/5 px-8 py-4 text-sm font-bold text-white backdrop-blur-md transition-all hover:bg-white/10 hover:border-white/20">
              View All Skills
            </button>
          </div>
        </div>
      </section>

      {/* Role Grid Section */}
      <main className="w-full max-w-7xl px-6 py-20 relative z-10">
        <div className="mb-14 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-white mb-2">Browse by Role</h2>
            <p className="text-[var(--text-muted)] text-lg">Click a specialization to discover hand-picked tools.</p>
          </div>
          <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent hidden sm:block mx-8" />
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {roles.map((role) => {
            const skillCount = counts[role.id] || 0;
            return (
              <Link
                key={role.id}
                href={`/role/${role.id}`}
                className="group relative flex flex-col overflow-hidden rounded-3xl glass glass-hover p-6 min-h-[220px]"
              >
                <div
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background: `radial-gradient(circle at 100% 0%, ${role.color}15, transparent 60%)`,
                  }}
                />
                <div
                  className="pointer-events-none absolute -bottom-10 -right-10 h-32 w-32 blur-[40px] opacity-20 transition-all duration-500 group-hover:opacity-60 group-hover:scale-150"
                  style={{ background: role.color }}
                />

                <div className="relative z-10 flex flex-1 flex-col">
                  <div className="mb-4 flex items-start justify-between">
                    <div
                      className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 text-3xl shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3"
                    >
                      {role.icon}
                    </div>
                    <span
                      className="inline-flex items-center justify-center rounded-full border border-white/5 px-3 py-1 text-xs font-bold backdrop-blur-xl transition-all"
                      style={{
                        backgroundColor: `${role.color}20`,
                        color: role.color,
                        boxShadow: `0 0 10px ${role.color}10`
                      }}
                    >
                      {skillCount} skills
                    </span>
                  </div>

                  <h3 className="mb-2 text-xl font-bold text-white tracking-tight">{role.name}</h3>
                  <p className="mb-4 text-sm leading-relaxed text-[var(--text-muted)] line-clamp-2">
                    {role.description}
                  </p>

                  <div className="mt-auto flex items-center justify-between font-semibold text-sm">
                    <span className="text-[var(--text-dim)] transition-colors group-hover:text-white">Learn more</span>
                    <svg className="h-5 w-5 text-[var(--text-dim)] transition-all group-hover:translate-x-1 group-hover:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full mt-auto border-t border-white/10 bg-[#030014]/50 backdrop-blur-lg px-6 py-12">
        <div className="mx-auto max-w-7xl flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600">
              <span className="text-sm text-white">⚡</span>
            </div>
            <span className="font-bold text-white tracking-tight">SkillHub</span>
          </div>

          <p className="text-sm font-medium text-[var(--text-muted)]">
            Powered by{" "}
            <a href="https://clawhub.ai" target="_blank" className="text-cyan-400 hover:text-cyan-300 transition-colors hover:underline underline-offset-4">
              ClawHub
            </a>
            {" "}· Ecosystem by{" "}
            <a href="https://github.com/openclaw/clawhub" target="_blank" className="text-cyan-400 hover:text-cyan-300 transition-colors hover:underline underline-offset-4">
              OpenClaw
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
