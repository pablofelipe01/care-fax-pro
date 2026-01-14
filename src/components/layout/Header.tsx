'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, Bell, User, LogOut } from 'lucide-react';
import { cn } from '@/lib/utils';
import Button from '../ui/Button';

interface HeaderProps {
  onMenuClick?: () => void;
  showMenuButton?: boolean;
  user?: {
    name: string;
    email: string;
  } | null;
  onLogout?: () => void;
}

const Header: React.FC<HeaderProps> = ({
  onMenuClick,
  showMenuButton = false,
  user,
  onLogout
}) => {
  const [showDropdown, setShowDropdown] = React.useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-200">
      <div className="flex items-center justify-between h-16 px-4 lg:px-6">
        {/* Left side */}
        <div className="flex items-center gap-4">
          {showMenuButton && (
            <button
              onClick={onMenuClick}
              className="p-2 rounded-lg text-[#6c757d] hover:bg-gray-100 lg:hidden"
            >
              <Menu className="w-6 h-6" />
            </button>
          )}

          <Link href="/">
            <Image
              src="/logo.png"
              alt="CareFax PRO"
              width={120}
              height={120}
              className="object-contain h-14 w-auto"
            />
          </Link>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-2">
          {user ? (
            <>
              {/* Notifications */}
              <button className="p-2 rounded-lg text-[#6c757d] hover:bg-gray-100 relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-[#dc3545] rounded-full"></span>
              </button>

              {/* User dropdown */}
              <div className="relative">
                <button
                  onClick={() => setShowDropdown(!showDropdown)}
                  className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100"
                >
                  <div className="w-8 h-8 rounded-full bg-[#4a90a4] flex items-center justify-center">
                    <User className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-sm font-medium text-[#1e3a5f] hidden md:block">
                    {user.name}
                  </span>
                </button>

                {showDropdown && (
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 py-1 animate-fade-in">
                    <div className="px-4 py-2 border-b border-gray-100">
                      <p className="text-sm font-medium text-[#1e3a5f]">{user.name}</p>
                      <p className="text-xs text-[#6c757d]">{user.email}</p>
                    </div>
                    <Link
                      href="/dashboard/settings"
                      className="flex items-center gap-2 px-4 py-2 text-sm text-[#1e3a5f] hover:bg-gray-50"
                      onClick={() => setShowDropdown(false)}
                    >
                      <User className="w-4 h-4" />
                      Settings
                    </Link>
                    <button
                      onClick={() => {
                        setShowDropdown(false);
                        onLogout?.();
                      }}
                      className="flex items-center gap-2 w-full px-4 py-2 text-sm text-[#dc3545] hover:bg-gray-50"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign out
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <Link href="/login">
                <Button variant="ghost" size="sm">
                  Login
                </Button>
              </Link>
              <Link href="/register">
                <Button variant="primary" size="sm">
                  Register
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
