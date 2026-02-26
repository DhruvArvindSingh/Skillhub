import { roles, Role } from "./roles";
import { Skill, SkillWithRoles } from "./types";
import skillsData from "./skills.json";

const allSkills: Skill[] = skillsData as Skill[];

function matchSkillToRoles(skill: Skill): string[] {
  const matched: string[] = [];
  const text = `${skill.name} ${skill.summary} ${skill.slug} ${skill.tags.join(" ")}`.toLowerCase();

  for (const role of roles) {
    for (const kw of role.keywords) {
      if (text.includes(kw.toLowerCase())) {
        matched.push(role.id);
        break;
      }
    }
  }
  return matched;
}

let _enriched: SkillWithRoles[] | null = null;

export function getEnrichedSkills(): SkillWithRoles[] {
  if (_enriched) return _enriched;
  _enriched = allSkills.map((s) => ({
    ...s,
    roleIds: matchSkillToRoles(s),
  }));
  return _enriched;
}

export function getSkillsByRole(roleId: string): SkillWithRoles[] {
  return getEnrichedSkills().filter((s) => s.roleIds.includes(roleId));
}

export function getRoleById(roleId: string): Role | undefined {
  return roles.find((r) => r.id === roleId);
}

export function getSkillBySlug(slug: string): SkillWithRoles | undefined {
  return getEnrichedSkills().find((s) => s.slug === slug);
}

export function searchSkills(query: string): SkillWithRoles[] {
  const q = query.toLowerCase().trim();
  if (!q) return [];
  return getEnrichedSkills().filter((s) => {
    const text = `${s.name} ${s.summary} ${s.slug} ${s.tags.join(" ")}`.toLowerCase();
    return text.includes(q);
  });
}

export function getRoleCounts(): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const role of roles) {
    counts[role.id] = getSkillsByRole(role.id).length;
  }
  return counts;
}
