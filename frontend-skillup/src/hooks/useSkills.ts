'use client';

import { useState, useCallback, useEffect } from 'react';
import { Skill, CreateSkillDto } from '@/src/types/skill';
import {
  getSkills,
  createSkill,
  deleteSkill,
} from '@/src/services/skill.service';

interface UseSkillsReturn {
  skills: Skill[];
  loading: boolean;
  error: string | null;
  fetchSkills: () => Promise<void>;
  addSkill: (dto: CreateSkillDto) => Promise<void>;
  removeSkill: (id: number) => Promise<void>;
  isDeleting: number | null;
}

export function useSkills(): UseSkillsReturn {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState<number | null>(null);

  const fetchSkills = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getSkills();
      setSkills(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch skills');
    } finally {
      setLoading(false);
    }
  }, []);

  const addSkill = useCallback(async (dto: CreateSkillDto) => {
    try {
      setError(null);
      const newSkill = await createSkill(dto);
      setSkills((prev) => [newSkill, ...prev]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add skill');
      throw err;
    }
  }, []);

  const removeSkill = useCallback(async (id: number) => {
    try {
      setIsDeleting(id);
      setError(null);
      await deleteSkill(id);
      setSkills((prev) => prev.filter((skill) => skill.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete skill');
      throw err;
    } finally {
      setIsDeleting(null);
    }
  }, []);

  useEffect(() => {
    fetchSkills();
  }, [fetchSkills]);

  return {
    skills,
    loading,
    error,
    fetchSkills,
    addSkill,
    removeSkill,
    isDeleting,
  };
}
