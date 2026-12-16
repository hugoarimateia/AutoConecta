import React from 'react';
import { Navigate } from 'react-router-dom';
import { getHomePathForRole, useAuth } from '../contexts/AuthContext';
import { PerfilUsuario } from '../types';
import { LoadingState } from '../components/Feedback';

interface ProtectedRouteProps {
  allowedRoles: PerfilUsuario[];
  children: React.ReactNode;
}

export function ProtectedRoute({ allowedRoles, children }: ProtectedRouteProps) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div style={{ padding: 40 }}>
        <LoadingState message="Verificando sessão..." />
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
