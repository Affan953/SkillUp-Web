'use client';

import { BookOpen } from 'lucide-react';

interface EmptyStateProps {
  onAddClick: () => void;
}

export default function EmptyState({ onAddClick }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-6">
        <BookOpen size={32} className="text-gray-400" />
      </div>

      <h3 className="text-2xl font-semibold text-gray-900 mb-2">
        No skills yet
      </h3>

      <p className="text-gray-600 text-center mb-8 max-w-md">
        Start building your profile by adding your first skill. Showcase your abilities and expertise.
      </p>

      <button
        onClick={onAddClick}
        className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
      >
        Add Your First Skill
      </button>
    </div>
  );
}
