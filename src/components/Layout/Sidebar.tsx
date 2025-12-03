'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { usePets } from '@/hooks/usePets';
import {
  IoHome,
  IoCalendar,
  IoPaw,
  IoPerson,
  IoSettings,
  IoAdd,
} from 'react-icons/io5';
import LoadingSpinner from '@/components/UI/LoadingSpinner';

export default function Sidebar() {
  const pathname = usePathname();
  const { user } = useAuth();
  const { pets, loading } = usePets();

  if (!user) return null;

  const isActive = (path: string) => pathname === path || pathname.startsWith(path + '/');

  const navLinkClass = (path: string) =>
    `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
      isActive(path)
        ? 'bg-blue-50 text-blue-600 font-medium'
        : 'text-gray-700 hover:bg-gray-100'
    }`;

  return (
    <aside className="hidden lg:flex lg:flex-col w-64 bg-white border-r border-gray-200 h-screen sticky top-0">
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900">Menu</h2>
      </div>

      <nav className="flex-1 overflow-y-auto p-4 space-y-2">
        <Link href="/dashboard" className={navLinkClass('/dashboard')}>
          <IoHome size={20} />
          <span>Dashboard</span>
        </Link>

        <Link href="/calendar" className={navLinkClass('/calendar')}>
          <IoCalendar size={20} />
          <span>Calendar</span>
        </Link>

        <Link href="/pets" className={navLinkClass('/pets')}>
          <IoPaw size={20} />
          <span>My Pets</span>
        </Link>

        <div className="pt-4 pb-2">
          <div className="px-4 py-2 flex items-center justify-between">
            <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Your Pets</h3>
            <Link href="/pets" className="text-blue-600 hover:text-blue-700">
              <IoAdd size={18} />
            </Link>
          </div>

          {loading ? (
            <div className="px-4 py-2">
              <LoadingSpinner size="sm" />
            </div>
          ) : pets.length > 0 ? (
            <div className="space-y-1">
              {pets.map((pet) => (
                <Link
                  key={pet.id}
                  href={`/calendar?pet=${pet.id}`}
                  className="block px-4 py-2 text-sm text-gray-600 hover:text-blue-600 hover:bg-gray-50 rounded truncate"
                  title={pet.name}
                >
                  {pet.name}
                </Link>
              ))}
            </div>
          ) : (
            <p className="px-4 py-2 text-sm text-gray-500">No pets yet</p>
          )}
        </div>

        <div className="pt-4 border-t border-gray-200">
          <Link href="/profile" className={navLinkClass('/profile')}>
            <IoPerson size={20} />
            <span>Profile</span>
          </Link>

          <Link href="/settings" className={navLinkClass('/settings')}>
            <IoSettings size={20} />
            <span>Settings</span>
          </Link>
        </div>
      </nav>
    </aside>
  );
}
