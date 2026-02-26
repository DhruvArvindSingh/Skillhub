import { roles } from "@/data/roles";
import { getSkillsByRole, getRoleById } from "@/data";
import { notFound } from "next/navigation";
import Link from "next/link";
import SkillList from "@/components/SkillList";

export function generateStaticParams() {
  return roles.map((r) => ({ roleId: r.id }));
}

export function generateMetadata({ params }: { params: Promise<{ roleId: string }> }) {
  // We can't await in generateMetadata for static, so we do sync lookup
  return {
    title: `SkillHub — Skills`,
    description: `AI agent skills organized by role`,
  };
}

export default async function RolePage({ params }: { params: Promise<{ roleId: string }> }) {
  const { roleId } = await params;
  const role = getRoleById(roleId);
  if (!role) return notFound();

  const skills = getSkillsByRole(roleId);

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
          <nav className="flex items-center gap-2 text-sm font-medium text-[var(--text-muted)]">
            <Link href="/" className="hover:text-white transition-colors">
              All Roles
            </Link>
            <span className="opacity-50">/</span>
            <span className="text-white drop-shadow-md">{role.name}</span>
          </nav>
        </div>
      </header>

      {/* Role Header Section */}
      <section className="relative w-full flex-col flex items-center overflow-hidden border-b border-white/5 px-6 py-20 text-center">
        {/* Glow Effects */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] blur-[100px] rounded-full pointer-events-none opacity-20"
          style={{ background: role.color }}
        />
        <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-cyan-500/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="relative z-10 mx-auto max-w-4xl w-full text-left sm:text-center flex flex-col sm:items-center">
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-2 self-start sm:self-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-[var(--text-muted)] backdrop-blur-md transition-all hover:bg-white/10 hover:text-white"
          >
            ← Back to all roles
          </Link>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-8">
            <div
              className="flex h-24 w-24 shrink-0 shadow-2xl items-center justify-center rounded-[2rem] bg-white/5 backdrop-blur-xl border border-white/20 text-5xl"
              style={{ boxShadow: `0 0 40px ${role.color}40` }}
            >
              {role.icon}
            </div>
            <div className="text-left">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tight mb-3">
                {role.name}
              </h1>
              <p className="max-w-xl text-lg text-[var(--text-muted)] leading-relaxed">
                {role.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <span
                  className="inline-flex items-center justify-center rounded-full border border-white/10 px-4 py-1.5 text-sm font-bold backdrop-blur-xl"
                  style={{
                    backgroundColor: `${role.color}20`,
                    color: role.color,
                    boxShadow: `0 0 15px ${role.color}15`
                  }}
                >
                  {skills.length} available skills
                </span>
                <span className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm font-medium text-white backdrop-blur-xl">
                  Curated Collection
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <main className="w-full max-w-7xl px-6 py-12 relative z-10">
        <SkillList initialSkills={skills} roleColor={role.color} />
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
