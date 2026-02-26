export interface Skill {
  slug: string;
  name: string;
  summary: string;
  version: string;
  downloads: number;
  stars: number;
  installs: number;
  versions: number;
  comments: number;
  tags: string[];
  changelog: string;
  createdAt: number;
  updatedAt: number;
  os: string[];
  source: string;
}

export interface SkillWithRoles extends Skill {
  roleIds: string[];
}
