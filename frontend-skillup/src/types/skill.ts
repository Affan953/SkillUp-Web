export interface Skill {
  id: number;
  title: string;
  description: string;
  category: string;
  level: string;
  userId: number;
  createdAt: string;
}

export interface CreateSkillDto {
  title: string;
  description?: string;
  category: string;
  level: string;
}
