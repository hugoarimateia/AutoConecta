import React, { Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Skeleton } from './components/ui/Skeleton';
import { AuthProvider, getHomePathForRole, useAuth } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { ToastProvider } from './contexts/ToastContext';
import {
  LazyAdminAuditPage,
  LazyAdminBookingsPage,
  LazyAdminComplaintsPage,
  LazyAdminDashboardPage,
  LazyAdminPaymentsPage,
  LazyAdminUsersPage,
  LazyAdminValidationPage,
  LazyBookLessonPage,
  LazyCandidateBookingsPage,
  LazyCandidateComplaintsPage,
  LazyCandidateHomePage,
  LazyCandidateMessagesPage,
  LazyCandidatePaymentsPage,
  LazyCandidateProfilePage,
  LazyCandidateProgressPage,
  LazyCandidateReviewsPage,
  LazyInstructorAvailabilityPage,
  LazyInstructorCredentialsPage,
  LazyInstructorDashboardPage,
  LazyInstructorFinancePage,
  LazyInstructorLessonLogPage,
  LazyInstructorMessagesPage,
  LazyInstructorProfilePage,
  LazyInstructorSchedulePage,
  LazyInstructorVehiclesPage,
  LazyLandingPage,
  LazyLegalPage,
  LazyLoginPage,
  LazyPublicInstructorProfilePage,
  LazyRegisterPage,
  LazySearchInstructorsPage,
} from './routes/lazyPages';
import { PersistentProtectedLayout } from './routes/ProtectedRoute';

function PublicSuspenseFallback() {
  return (
    <div className="landing-page" aria-busy="true" aria-label="Carregando página">
      <div className="landing-nav">
        <div className="landing-inner row between" style={{ minHeight: 68 }}>
          <Skeleton width={160} height={28} />
          <div className="row">
            <Skeleton width={74} height={34} />
            <Skeleton width={104} height={34} />
          </div>
        </div>
      </div>
      <div className="landing-inner stack-lg ac-skeleton-group" style={{ paddingBlock: 'clamp(28px, 5vw, 56px)' }}>
        <div className="grid g-asym" style={{ gap: 'var(--space-6)' }}>
          <div className="stack">
            <Skeleton width={210} height={24} shape="pill" />
            <Skeleton width="90%" height={44} />
            <Skeleton width="78%" height={44} />
            <Skeleton width="92%" height={20} />
            <div className="row">
              <Skeleton width={156} height={44} />
              <Skeleton width={162} height={44} />
            </div>
          </div>
          <div className="ac-card elevated stack">
            <Skeleton width="55%" height={18} />
            <Skeleton width="100%" height={70} />
            <Skeleton width="100%" height={70} />
            <Skeleton width="100%" height={70} />
          </div>
        </div>
      </div>
    </div>
  );
}

function RootRedirect() {
  const { user, loading } = useAuth();
  if (loading) return <PublicSuspenseFallback />;
  if (!user) return <LazyLandingPage />;
  return <Navigate to={getHomePathForRole(user.perfil)} replace />;
}

export function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <AuthProvider>
          <BrowserRouter>
            <Suspense fallback={<PublicSuspenseFallback />}>
              <Routes>
                <Route path="/" element={<RootRedirect />} />
                <Route path="/login" element={<LazyLoginPage />} />
                <Route path="/cadastro" element={<LazyRegisterPage />} />
                <Route path="/termos" element={<LazyLegalPage />} />

                {/* Módulo Candidato com AppShell persistente */}
                <Route element={<PersistentProtectedLayout allowedRoles={['CANDIDATO']} />}>
                  <Route path="/candidato" element={<LazyCandidateHomePage />} />
                  <Route path="/candidato/buscar" element={<LazySearchInstructorsPage />} />
                  <Route path="/candidato/instrutores/:id" element={<LazyPublicInstructorProfilePage />} />
                  <Route path="/candidato/agendar/:id" element={<LazyBookLessonPage />} />
                  <Route path="/candidato/aulas" element={<LazyCandidateBookingsPage />} />
                  <Route path="/candidato/progresso" element={<LazyCandidateProgressPage />} />
                  <Route path="/candidato/pagamentos" element={<LazyCandidatePaymentsPage />} />
                  <Route path="/candidato/avaliacoes" element={<LazyCandidateReviewsPage />} />
                  <Route path="/candidato/mensagens" element={<LazyCandidateMessagesPage />} />
                  <Route path="/candidato/denuncias" element={<LazyCandidateComplaintsPage />} />
                  <Route path="/candidato/perfil" element={<LazyCandidateProfilePage />} />
                </Route>

                {/* Módulo Instrutor com AppShell persistente */}
                <Route element={<PersistentProtectedLayout allowedRoles={['INSTRUTOR']} />}>
                  <Route path="/instrutor" element={<LazyInstructorDashboardPage />} />
                  <Route path="/instrutor/agenda" element={<LazyInstructorSchedulePage />} />
                  <Route path="/instrutor/disponibilidade" element={<LazyInstructorAvailabilityPage />} />
                  <Route path="/instrutor/aulas" element={<LazyInstructorLessonLogPage />} />
                  <Route path="/instrutor/veiculos" element={<LazyInstructorVehiclesPage />} />
                  <Route path="/instrutor/credenciais" element={<LazyInstructorCredentialsPage />} />
                  <Route path="/instrutor/financeiro" element={<LazyInstructorFinancePage />} />
                  <Route path="/instrutor/mensagens" element={<LazyInstructorMessagesPage />} />
                  <Route path="/instrutor/perfil" element={<LazyInstructorProfilePage />} />
                </Route>

                {/* Módulo Administrador com AppShell persistente */}
                <Route element={<PersistentProtectedLayout allowedRoles={['ADMIN']} />}>
                  <Route path="/admin" element={<LazyAdminDashboardPage />} />
                  <Route path="/admin/validacao" element={<LazyAdminValidationPage />} />
                  <Route path="/admin/usuarios" element={<LazyAdminUsersPage />} />
                  <Route path="/admin/agendamentos" element={<LazyAdminBookingsPage />} />
                  <Route path="/admin/pagamentos" element={<LazyAdminPaymentsPage />} />
                  <Route path="/admin/denuncias" element={<LazyAdminComplaintsPage />} />
                  <Route path="/admin/auditoria" element={<LazyAdminAuditPage />} />
                </Route>

                <Route path="*" element={<RootRedirect />} />
              </Routes>
            </Suspense>
          </BrowserRouter>
        </AuthProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;
