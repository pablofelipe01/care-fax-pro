'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from './Header';
import Sidebar from './Sidebar';
import { demoUser } from '@/data/mock-data';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const router = useRouter();

  const handleLogout = () => {
    // In real app, would clear session/tokens
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa]">
      <Header
        showMenuButton={true}
        onMenuClick={() => setSidebarOpen(true)}
        user={{
          name: demoUser.name,
          email: demoUser.email
        }}
        onLogout={handleLogout}
      />

      <div className="flex">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        <main className="flex-1 p-4 lg:p-6 min-h-[calc(100vh-4rem)]">
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
