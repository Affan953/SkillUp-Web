'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/src/hooks/useAuth';
import { useSkills } from '@/src/hooks/useSkills';
import { isAuthenticated } from '@/src/lib/auth';
import { DashboardLayout } from '@/src/components/dashboard';
import { SkillCard, AddSkillModal, EmptyState } from '@/src/components/skills';
import { Plus, AlertCircle } from 'lucide-react';

export default function SkillsPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const { skills, loading, error, addSkill, removeSkill, isDeleting } =
    useSkills();
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (!authLoading && !isAuthenticated()) {
      router.replace('/login');
    }
  }, [authLoading, router]);

  if (authLoading) {
    return (
      <DashboardLayout userName={user?.username || 'User'} isLoading={authLoading}>
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-500 border-t-transparent mx-auto mb-4" />
            <p className="text-gray-600">Loading skills...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (!user) return null;

  return (
    <DashboardLayout userName={user.username} userAvatar={undefined} isLoading={authLoading}>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Skills</h1>
            <p className="mt-2 text-gray-600">
              Manage and showcase your professional expertise
            </p>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            <Plus size={20} />
            <span>Add Skill</span>
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
            <AlertCircle size={20} className="text-red-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-medium text-red-900">Error</h3>
              <p className="text-sm text-red-800 mt-1">{error}</p>
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading ? (
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div
                key={i}
                className="bg-gray-200 rounded-lg h-32 animate-pulse"
              />
            ))}
          </div>
        ) : skills.length === 0 ? (
          /* Empty State */
          <div className="bg-white rounded-lg border border-gray-200">
            <EmptyState onAddClick={() => setIsModalOpen(true)} />
          </div>
        ) : (
          /* Skills Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill) => (
              <SkillCard
                key={skill.id}
                skill={skill}
                onDelete={removeSkill}
                isDeleting={isDeleting === skill.id}
              />
            ))}
          </div>
        )}

        {/* Stats Footer */}
        {!loading && skills.length > 0 && (
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200 rounded-lg p-6">
            <p className="text-sm text-gray-600">
              <span className="font-semibold text-gray-900">
                {skills.length} skill{skills.length !== 1 ? 's' : ''}
              </span>{' '}
              added to your profile
            </p>
          </div>
        )}
      </div>

      {/* Add Skill Modal */}
      <AddSkillModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={addSkill}
        isLoading={loading}
      />
    </DashboardLayout>
  );
}
