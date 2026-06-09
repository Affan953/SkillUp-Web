'use client';

import { Skill } from '@/src/types/skill';
import { Trash2 } from 'lucide-react';

interface SkillCardProps {
  skill: Skill;
  onDelete: (id: number) => Promise<void>;
  isDeleting: boolean;
}

const getLevelColor = (level: string): string => {
  switch (level.toLowerCase()) {
    case 'beginner':
      return 'bg-blue-100 text-blue-800';
    case 'intermediate':
      return 'bg-yellow-100 text-yellow-800';
    case 'advanced':
      return 'bg-purple-100 text-purple-800';
    case 'expert':
      return 'bg-red-100 text-red-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

const getCategoryEmoji = (category: string): string => {
  const emojiMap: Record<string, string> = {
    programming: '💻',
    design: '🎨',
    marketing: '📢',
    writing: '✍️',
    business: '💼',
    language: '🗣️',
    music: '🎵',
    sports: '⚽',
    other: '🎯',
  };
  return emojiMap[category.toLowerCase()] || '🎯';
};

export default function SkillCard({
  skill,
  onDelete,
  isDeleting,
}: SkillCardProps) {
  const handleDelete = async () => {
    if (window.confirm(`Delete skill "${skill.title}"?`)) {
      try {
        await onDelete(skill.id);
      } catch (error) {
        console.error('Failed to delete skill:', error);
      }
    }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow hover:border-gray-300 group">
      {/* Header with Title and Delete Button */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900">{skill.title}</h3>
          <p className="text-sm text-gray-600 mt-1 line-clamp-2">
            {skill.description || 'No description'}
          </p>
        </div>
        <button
          onClick={handleDelete}
          disabled={isDeleting}
          className="ml-2 p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100 disabled:opacity-50"
          title="Delete skill"
        >
          {isDeleting ? (
            <div className="w-5 h-5 border-2 border-red-600 border-t-transparent rounded-full animate-spin" />
          ) : (
            <Trash2 size={18} />
          )}
        </button>
      </div>

      {/* Category and Level Tags */}
      <div className="flex flex-wrap items-center gap-3 mb-4">
        {/* Category */}
        <div className="flex items-center gap-2 bg-gray-50 px-3 py-1.5 rounded-full border border-gray-200">
          <span className="text-sm">{getCategoryEmoji(skill.category)}</span>
          <span className="text-xs font-medium text-gray-700 capitalize">
            {skill.category}
          </span>
        </div>

        {/* Level */}
        <div className={`px-3 py-1.5 rounded-full text-xs font-medium capitalize ${getLevelColor(skill.level)}`}>
          {skill.level}
        </div>
      </div>

      {/* Created Date */}
      <div className="pt-4 border-t border-gray-100">
        <p className="text-xs text-gray-500">
          Added on {new Date(skill.createdAt).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
          })}
        </p>
      </div>
    </div>
  );
}
