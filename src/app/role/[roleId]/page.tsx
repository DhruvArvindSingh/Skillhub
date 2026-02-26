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
          <nav className="flex items-center gap-2 text-sm text-[var(--text-muted)]">
            <Link href="/" className="hover:text-[var(--text)] transition-colors">
              All Roles
            </Link>
            <span>›</span>
            <span className="text-[var(--text)]">{role.name}</span>
          </nav>
        </div>
      </header>

      {/* Role Header */}
      <section className="relative overflow-hidden border-b border-[var(--border)] px-6 py-14">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(ellipse at top left, ${role.color}12, transparent 60%)`,
          }}
        />
        <div className="relative mx-auto max-w-7xl">
          <Link
            href="/"
            className="mb-6 inline-flex items-center gap-1 rounded-lg border border-[var(--border)] px-3 py-1.5 text-xs text-[var(--text-muted)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--text)]"
          >
            ← Back to all roles
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-5xl">{role.icon}</span>
            <div>
              <h1 className="text-3xl font-bold">{role.name}</h1>
              <p className="mt-1 text-[var(--text-muted)]">{role.description}</p>
            </div>
          </div>
          <div className="mt-4">
            <span
              className="rounded-full px-4 py-1.5 text-sm font-medium"
              style={{
                backgroundColor: `${role.color}18`,
                color: role.color,
              }}
            >
              {skills.length} skills available
            </span>
          </div>
        </div>
      </section>

      {/* Skills */}
      <main className="mx-auto max-w-7xl px-6 py-8">
        <SkillList initialSkills={skills} roleColor={role.color} />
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
