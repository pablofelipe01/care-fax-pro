'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  Search,
  ClipboardList,
  CreditCard,
  Star,
  Settings,
  X,
  ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const navItems = [
  { label: 'Dashboard', href: '/dashboard', icon: Home },
  { label: 'New Search', href: '/dashboard/search', icon: Search },
  { label: 'Search History', href: '/dashboard/history', icon: ClipboardList },
  { label: 'My Plan', href: '/dashboard/plans', icon: CreditCard },
  { label: 'Caregiver Network', href: '/caregivers', icon: Star },
  { label: 'Settings', href: '/dashboard/settings', icon: Settings }
];

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed top-0 left-0 z-50 h-full w-64 bg-white border-r border-gray-200 transition-transform duration-300 lg:translate-x-0 lg:static lg:z-0',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        {/* Mobile close button */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200 lg:hidden">
          <span className="text-lg font-bold text-[#1e3a5f]">Menu</span>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-[#6c757d] hover:bg-gray-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-1 mt-16 lg:mt-0 pb-48">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={cn(
                  'flex items-center gap-3 px-4 py-3 rounded-lg transition-colors duration-200',
                  isActive
                    ? 'bg-[#1e3a5f] text-white'
                    : 'text-[#6c757d] hover:bg-gray-100 hover:text-[#1e3a5f]'
                )}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
                {isActive && <ChevronRight className="w-4 h-4 ml-auto" />}
              </Link>
            );
          })}
        </nav>

        {/* Bottom section */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 bg-white">
          <div className="bg-gradient-to-r from-[#1e3a5f] to-[#4a90a4] rounded-lg p-4 text-white">
            <h4 className="font-semibold mb-1">Need Help?</h4>
            <p className="text-sm opacity-90 mb-3">
              Contact our support team
            </p>
            <a
              href="https://carefax.net"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-sm font-medium text-[#f5a623] hover:underline"
            >
              Visit CareFax.net →
            </a>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
