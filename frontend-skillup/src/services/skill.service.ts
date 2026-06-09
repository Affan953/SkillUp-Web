import api from '@/src/lib/axios';
import { API_ENDPOINTS } from './api';
import { Skill, CreateSkillDto } from '@/src/types/skill';

export async function createSkill(dto: CreateSkillDto): Promise<Skill> {
  const { data } = await api.post<Skill>(API_ENDPOINTS.skills.base, dto);
  return data;
}

export async function getSkills(): Promise<Skill[]> {
  const { data } = await api.get<Skill[]>(API_ENDPOINTS.skills.base);
  return data;
}

export async function deleteSkill(id: number): Promise<{ message: string }> {
  const { data } = await api.delete<{ message: string }>(
    API_ENDPOINTS.skills.byId(id),
  );
  return data;
}
