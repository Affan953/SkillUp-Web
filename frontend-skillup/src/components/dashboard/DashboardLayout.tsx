'use client';

import { useState, ReactNode } from 'react';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

interface DashboardLayoutProps {
  children: ReactNode;
  userName?: string;
  userAvatar?: string;
  isLoading?: boolean;
}

export default function DashboardLayout({
  children,
  userName = 'User',
  userAvatar,
  isLoading = false,
}: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const closeSidebar = () => setSidebarOpen(false);
  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={closeSidebar} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <Topbar
          onMenuClick={toggleSidebar}
          userName={userName}
          userAvatar={userAvatar}
          isLoading={isLoading}
        />

        {/* Content Area */}
        <main className="flex-1 overflow-auto">
          <div className="p-4 md:p-8 h-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
