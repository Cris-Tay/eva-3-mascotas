'use client';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import Button from '@/components/UI/Button';
import { useState } from 'react';
import { IoMenu, IoClose } from 'react-icons/io5';

export default function Header() {
  const { user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    window.location.href = '/login';
  };

  return (
    <header className="bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href={user ? '/dashboard' : '/'} className="flex items-center gap-2">
            <span className="text-2xl">🐾</span>
            <span className="text-xl font-bold text-blue-600">Pet Calendar</span>
          </Link>

          {user && (
            <>
              <nav className="hidden md:flex items-center gap-8">
                <Link href="/dashboard" className="text-gray-700 hover:text-blue-600 transition-colors">
                  Dashboard
                </Link>
                <Link href="/calendar" className="text-gray-700 hover:text-blue-600 transition-colors">
                  Calendar
                </Link>
                <Link href="/pets" className="text-gray-700 hover:text-blue-600 transition-colors">
                  Pets
                </Link>
                <Link href="/profile" className="text-gray-700 hover:text-blue-600 transition-colors">
                  Profile
                </Link>
              </nav>

              <div className="hidden md:flex items-center gap-4">
                <span className="text-sm text-gray-600">{user.email}</span>
                <Button variant="secondary" size="sm" onClick={handleLogout}>
                  Logout
                </Button>
              </div>

              <button
                className="md:hidden p-2 text-gray-700 hover:bg-gray-100 rounded-lg"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <IoClose size={24} /> : <IoMenu size={24} />}
              </button>
            </>
          )}
        </div>

        {user && mobileMenuOpen && (
          <nav className="md:hidden pb-4 flex flex-col gap-2">
            <Link href="/dashboard" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">
              Dashboard
            </Link>
            <Link href="/calendar" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">
              Calendar
            </Link>
            <Link href="/pets" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">
              Pets
            </Link>
            <Link href="/profile" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">
              Profile
            </Link>
            <Button variant="secondary" fullWidth onClick={handleLogout}>
              Logout
            </Button>
          </nav>
        )}
      </div>
    </header>
  );
}
