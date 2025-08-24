
'use client';

import React, { ComponentType, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/auth-context';
import AppSidebar from '@/components/layout/app-sidebar';
import { storeKeepers } from '@/lib/mock-data';

const withAuth = <P extends object>(WrappedComponent: ComponentType<P>, allowedRoles?: string[]) => {
  const AuthComponent = (props: P) => {
    const { user, loading } = useAuth();
    const router = useRouter();

    const currentUser = storeKeepers.find(keeper => keeper.email === user?.email);
    const userRole = currentUser?.role;

    useEffect(() => {
      if (loading) return;
      
      if (!user) {
        router.replace('/login');
        return;
      }
      
      if (allowedRoles && userRole && !allowedRoles.includes(userRole)) {
        router.replace('/dashboard');
      }

    }, [user, loading, router, userRole, allowedRoles]);

    if (loading || !user || (allowedRoles && !allowedRoles.includes(userRole!))) {
      return (
        <div className="flex h-screen items-center justify-center">
          <div className="text-lg">Loading...</div>
        </div>
      );
    }

    return (
      <div className="relative flex min-h-dvh">
        <AppSidebar />
        <main className="flex-1 overflow-y-auto">
          <div className="p-6 lg:p-8">
            <WrappedComponent {...props} />
          </div>
        </main>
      </div>
    );
  };

  AuthComponent.displayName = `WithAuth(${WrappedComponent.displayName || WrappedComponent.name || 'Component'})`;

  return AuthComponent;
};

export default withAuth;
