import React, { Suspense } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { DashboardSkeleton, RouteSuspenseFallback } from '../components/ui/Skeleton';
import { getHomePathForRole, useAuth } from '../contexts/AuthContext';
import { PerfilUsuario } from '../types';

interface ProtectedRouteProps {
  allowedRoles: PerfilUsuario[];
  children: React.ReactNode;
}

export function ProtectedRoute({ allowedRoles, children }: ProtectedRouteProps) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div style={{ padding: 24 }}>
        <DashboardSkeleton statusText="Verificando sessão..." />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(user.perfil)) {
    return <Navigate to={getHomePathForRole(user.perfil)} replace />;
  }

  return <>{children}</>;
}

/**
 * Preserva o AppShell montado entre sub-rotas do mesmo perfil, mantendo a barra lateral/topbar estáveis
 * e exibindo o skeleton contextual dentro da área principal enquanto chunks lazy são carregados.
 */
export function PersistentProtectedLayout({ allowedRoles }: { allowedRoles: PerfilUsuario[] }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="main-area" style={{ paddingTop: 32 }}>
        <DashboardSkeleton
          variant={allowedRoles[0] === 'ADMIN' ? 'admin' : allowedRoles[0] === 'INSTRUTOR' ? 'instrutor' : 'candidato'}
          statusText="Verificando sessão..."
        />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(user.perfil)) {
    return <Navigate to={getHomePathForRole(user.perfil)} replace />;
  }

  return (
    <AppShell isPersistentRoot>
      <Suspense fallback={<RouteSuspenseFallback pathname={location.pathname} />}>
        <Outlet />
      </Suspense>
    </AppShell>
  );
}
