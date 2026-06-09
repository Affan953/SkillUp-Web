'use client';

import { Skill } from '@/src/types/skill';
import { TrendingUp, Zap, Award } from 'lucide-react';

interface DashboardStatsProps {
  skills: Skill[];
  loading?: boolean;
}

export default function DashboardStats({
  skills,
  loading = false,
}: DashboardStatsProps) {
  // Calculate statistics
  const totalSkills = skills.length;
  const beginnerSkills = skills.filter(
    (skill) => skill.level.toLowerCase() === 'beginner'
  ).length;
  const advancedSkills = skills.filter(
    (skill) =>
      skill.level.toLowerCase() === 'intermediate' ||
      skill.level.toLowerCase() === 'advanced' ||
      skill.level.toLowerCase() === 'expert'
  ).length;

  const stats = [
    {
      label: 'Total Skills',
      value: totalSkills,
      description: 'Skills in your profile',
      icon: TrendingUp,
      color: 'bg-blue-500',
      bgLight: 'bg-blue-100',
      textColor: 'text-blue-600',
    },
    {
      label: 'Beginner',
      value: beginnerSkills,
      description: 'Skills to develop',
      icon: Zap,
      color: 'bg-yellow-500',
      bgLight: 'bg-yellow-100',
      textColor: 'text-yellow-600',
    },
    {
      label: 'Advanced',
      value: advancedSkills,
      description: 'Intermediate & Expert',
      icon: Award,
      color: 'bg-purple-500',
      bgLight: 'bg-purple-100',
      textColor: 'text-purple-600',
    },
  ];

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="bg-white rounded-lg border border-gray-200 p-6"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="h-4 w-24 bg-gray-200 rounded animate-pulse" />
                <div className="h-8 w-16 bg-gray-200 rounded mt-3 animate-pulse" />
                <div className="h-3 w-32 bg-gray-200 rounded mt-2 animate-pulse" />
              </div>
              <div className="w-12 h-12 bg-gray-200 rounded-lg animate-pulse" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div
            key={index}
            className="group bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md hover:border-gray-300 transition-all duration-200"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                {/* Label */}
                <p className="text-sm font-medium text-gray-600 uppercase tracking-wide">
                  {stat.label}
                </p>

                {/* Value */}
                <p className="text-4xl font-bold text-gray-900 mt-2">
                  {stat.value}
                </p>

                {/* Description */}
                <p className="text-xs text-gray-500 mt-1">
                  {stat.description}
                </p>
              </div>

              {/* Icon */}
              <div className={`${stat.bgLight} rounded-lg p-3 group-hover:scale-110 transition-transform duration-200`}>
                <Icon size={24} className={stat.textColor} />
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mt-4 pt-4 border-t border-gray-100">
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500">
                  {((stat.value / Math.max(totalSkills, 1)) * 100).toFixed(0)}% of total
                </span>
                <div className="flex-1 ml-2 h-1 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${stat.color} transition-all duration-500`}
                    style={{
                      width: `${(stat.value / Math.max(totalSkills, 1)) * 100}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
