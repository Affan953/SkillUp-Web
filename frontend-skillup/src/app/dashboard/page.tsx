'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/src/hooks/useAuth';
import { useSkills } from '@/src/hooks/useSkills';
import { isAuthenticated } from '@/src/lib/auth';
import { DashboardLayout, DashboardStats } from '@/src/components/dashboard';

export default function DashboardPage() {
  const router = useRouter();
  const { user, loading, logout } = useAuth();
  const { skills, loading: skillsLoading } = useSkills();

  useEffect(() => {
    if (!loading && !isAuthenticated()) {
      router.replace('/login');
    }
  }, [loading, router]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" />
      </div>
    );
  }

  if (!user) return null;

  return (
    <DashboardLayout userName={user.username} userAvatar={undefined} isLoading={loading}>
      <div className="space-y-8">
        {/* Welcome Section */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome Back, {user.username} 👋
          </h1>
          <p className="mt-2 text-gray-600">
            Here's what's happening with your skills today
          </p>
        </div>

        {/* Dashboard Grid */}
        <DashboardStats skills={skills} loading={skillsLoading} />

        {/* Recent Activity */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <a
              href="/dashboard/skills"
              className="flex items-center justify-between p-4 bg-gray-50 hover:bg-blue-50 rounded-lg transition-colors border border-gray-200 hover:border-blue-200 group"
            >
              <div>
                <p className="font-medium text-gray-900 group-hover:text-blue-600">
                  Manage Skills
                </p>
                <p className="text-xs text-gray-600 mt-1">
                  {skills.length} skill{skills.length !== 1 ? 's' : ''} added
                </p>
              </div>
              <div className="text-2xl">→</div>
            </a>

            <a
              href="/dashboard/profile"
              className="flex items-center justify-between p-4 bg-gray-50 hover:bg-blue-50 rounded-lg transition-colors border border-gray-200 hover:border-blue-200 group"
            >
              <div>
                <p className="font-medium text-gray-900 group-hover:text-blue-600">
                  View Profile
                </p>
                <p className="text-xs text-gray-600 mt-1">
                  {user.username} • Active Member
                </p>
              </div>
              <div className="text-2xl">→</div>
            </a>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
