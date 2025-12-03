'use client';
import { useAuth } from '@/hooks/useAuth';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect } from 'react';
import LoadingSpinner from '@/components/UI/LoadingSpinner';

interface AuthGuardProps {
  children: React.ReactNode;
}

export default function AuthGuard({ children }: AuthGuardProps) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading && !user && !isPublicRoute(pathname)) {
      router.push('/login');
    }
  }, [user, loading, router, pathname]);

  if (loading) {
    return <LoadingSpinner fullScreen />;
  }

  if (!user && !isPublicRoute(pathname)) {
    return null;
  }

  return <>{children}</>;
}

function isPublicRoute(pathname: string): boolean {
  const publicRoutes = ['/login', '/register'];
  return publicRoutes.includes(pathname);
}
