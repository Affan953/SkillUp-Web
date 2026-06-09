'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/src/hooks/useAuth';
import { isAuthenticated } from '@/src/lib/auth';
import { DashboardLayout } from '@/src/components/dashboard';
import { User, Mail } from 'lucide-react';

export default function ProfilePage() {
  const router = useRouter();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading && !isAuthenticated()) {
      router.replace('/login');
    }
  }, [loading, router]);

  if (loading) {
    return (
      <DashboardLayout userName={user?.username || 'User'} isLoading={loading}>
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-500 border-t-transparent mx-auto mb-4" />
            <p className="text-gray-600">Loading profile...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (!user) return null;

  return (
    <DashboardLayout userName={user.username} userAvatar={undefined} isLoading={loading}>
      <div className="space-y-8 max-w-2xl">
        {/* Welcome Section */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome Back, {user.username} 👋
          </h1>
          <p className="text-gray-600">
            Manage your profile information and account settings
          </p>
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          {/* Header Background */}
          <div className="h-24 bg-gradient-to-r from-blue-500 to-blue-600" />

          {/* Profile Content */}
          <div className="px-6 pb-6">
            {/* Avatar Section */}
            <div className="flex items-end gap-4 -mt-12 mb-6">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white text-2xl font-bold border-4 border-white shadow-lg">
                {user.username.charAt(0).toUpperCase()}
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-900">{user.username}</h2>
                <p className="text-gray-600 text-sm">Active Member</p>
              </div>
            </div>

            {/* User Information */}
            <div className="space-y-4">
              {/* Username */}
              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg border border-gray-100">
                <User size={20} className="text-gray-400" />
                <div className="flex-1">
                  <p className="text-xs text-gray-600 font-medium uppercase tracking-wide">
                    Username
                  </p>
                  <p className="text-gray-900 font-medium">{user.username}</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg border border-gray-100">
                <Mail size={20} className="text-gray-400" />
                <div className="flex-1">
                  <p className="text-xs text-gray-600 font-medium uppercase tracking-wide">
                    Email
                  </p>
                  <p className="text-gray-900 font-medium">{user.email}</p>
                </div>
              </div>

              {/* User ID */}
              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg border border-gray-100">
                <div className="w-5 h-5 rounded bg-gray-400" />
                <div className="flex-1">
                  <p className="text-xs text-gray-600 font-medium uppercase tracking-wide">
                    User ID
                  </p>
                  <p className="text-gray-900 font-medium font-mono text-sm">{user.id}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <p className="text-sm text-gray-600 font-medium">Account Status</p>
            <p className="text-2xl font-bold text-green-600 mt-2">Active</p>
            <p className="text-xs text-gray-500 mt-2">Your account is active and verified</p>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <p className="text-sm text-gray-600 font-medium">Member Since</p>
            <p className="text-2xl font-bold text-blue-600 mt-2">
              {new Date().getFullYear()}
            </p>
            <p className="text-xs text-gray-500 mt-2">Year of joining</p>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <p className="text-sm text-gray-600 font-medium">Skills</p>
            <p className="text-2xl font-bold text-purple-600 mt-2">0</p>
            <p className="text-xs text-gray-500 mt-2">Total skills added</p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
