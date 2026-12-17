import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, getHomePathForRole, useAuth } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { ToastProvider } from './contexts/ToastContext';
import { ProtectedRoute } from './routes/ProtectedRoute';

import { LandingPage } from './pages/public/LandingPage';
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';
import { LegalPage } from './pages/auth/LegalPage';

import { CandidateHomePage } from './pages/candidato/CandidateHomePage';
import { SearchInstructorsPage } from './pages/candidato/SearchInstructorsPage';
import { InstructorProfilePage as PublicInstructorProfilePage } from './pages/candidato/InstructorProfilePage';
import { BookLessonPage } from './pages/candidato/BookLessonPage';
import { CandidateBookingsPage } from './pages/candidato/CandidateBookingsPage';
import { CandidateProgressPage } from './pages/candidato/CandidateProgressPage';
import { CandidatePaymentsPage } from './pages/candidato/CandidatePaymentsPage';
import { CandidateReviewsPage } from './pages/candidato/CandidateReviewsPage';
import { CandidateMessagesPage } from './pages/candidato/CandidateMessagesPage';
import { CandidateProfilePage } from './pages/candidato/CandidateProfilePage';
import { CandidateComplaintsPage } from './pages/candidato/CandidateComplaintsPage';

import { InstructorDashboardPage } from './pages/instrutor/InstructorDashboardPage';
import { InstructorSchedulePage } from './pages/instrutor/InstructorSchedulePage';
import { InstructorAvailabilityPage } from './pages/instrutor/InstructorAvailabilityPage';
import { InstructorLessonLogPage } from './pages/instrutor/InstructorLessonLogPage';
import { InstructorVehiclesPage } from './pages/instrutor/InstructorVehiclesPage';
import { InstructorCredentialsPage } from './pages/instrutor/InstructorCredentialsPage';
import { InstructorFinancePage } from './pages/instrutor/InstructorFinancePage';
import { InstructorMessagesPage } from './pages/instrutor/InstructorMessagesPage';
import { InstructorProfilePage } from './pages/instrutor/InstructorProfilePage';

import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { AdminValidationPage } from './pages/admin/AdminValidationPage';
import { AdminUsersPage } from './pages/admin/AdminUsersPage';
import { AdminBookingsPage } from './pages/admin/AdminBookingsPage';
import { AdminPaymentsPage } from './pages/admin/AdminPaymentsPage';
import { AdminComplaintsPage } from './pages/admin/AdminComplaintsPage';
import { AdminAuditPage } from './pages/admin/AdminAuditPage';

function RootRedirect() {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (!user) return <LandingPage />;
  return <Navigate to={getHomePathForRole(user.perfil)} replace />;
}

export function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <AuthProvider>
          <BrowserRouter>
            <Routes>
          <Route path="/" element={<RootRedirect />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/cadastro" element={<RegisterPage />} />
          <Route path="/termos" element={<LegalPage />} />

          {/* Módulo Candidato */}
          <Route
            path="/candidato"
            element={
              <ProtectedRoute allowedRoles={['CANDIDATO']}>
                <CandidateHomePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/candidato/buscar"
            element={
              <ProtectedRoute allowedRoles={['CANDIDATO']}>
                <SearchInstructorsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/candidato/instrutores/:id"
            element={
              <ProtectedRoute allowedRoles={['CANDIDATO']}>
                <PublicInstructorProfilePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/candidato/agendar/:id"
            element={
              <ProtectedRoute allowedRoles={['CANDIDATO']}>
                <BookLessonPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/candidato/aulas"
            element={
              <ProtectedRoute allowedRoles={['CANDIDATO']}>
                <CandidateBookingsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/candidato/progresso"
            element={
              <ProtectedRoute allowedRoles={['CANDIDATO']}>
                <CandidateProgressPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/candidato/pagamentos"
            element={
              <ProtectedRoute allowedRoles={['CANDIDATO']}>
                <CandidatePaymentsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/candidato/avaliacoes"
            element={
              <ProtectedRoute allowedRoles={['CANDIDATO']}>
                <CandidateReviewsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/candidato/mensagens"
            element={
              <ProtectedRoute allowedRoles={['CANDIDATO']}>
                <CandidateMessagesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/candidato/denuncias"
            element={
              <ProtectedRoute allowedRoles={['CANDIDATO']}>
                <CandidateComplaintsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/candidato/perfil"
            element={
              <ProtectedRoute allowedRoles={['CANDIDATO']}>
                <CandidateProfilePage />
              </ProtectedRoute>
            }
          />

          {/* Módulo Instrutor */}
          <Route
            path="/instrutor"
            element={
              <ProtectedRoute allowedRoles={['INSTRUTOR']}>
                <InstructorDashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/instrutor/agenda"
            element={
              <ProtectedRoute allowedRoles={['INSTRUTOR']}>
                <InstructorSchedulePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/instrutor/disponibilidade"
            element={
              <ProtectedRoute allowedRoles={['INSTRUTOR']}>
                <InstructorAvailabilityPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/instrutor/aulas"
            element={
              <ProtectedRoute allowedRoles={['INSTRUTOR']}>
                <InstructorLessonLogPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/instrutor/veiculos"
            element={
              <ProtectedRoute allowedRoles={['INSTRUTOR']}>
                <InstructorVehiclesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/instrutor/credenciais"
            element={
              <ProtectedRoute allowedRoles={['INSTRUTOR']}>
                <InstructorCredentialsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/instrutor/financeiro"
            element={
              <ProtectedRoute allowedRoles={['INSTRUTOR']}>
                <InstructorFinancePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/instrutor/mensagens"
            element={
              <ProtectedRoute allowedRoles={['INSTRUTOR']}>
                <InstructorMessagesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/instrutor/perfil"
            element={
              <ProtectedRoute allowedRoles={['INSTRUTOR']}>
                <InstructorProfilePage />
              </ProtectedRoute>
            }
          />

          {/* Módulo Administrador */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <AdminDashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/validacao"
            element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <AdminValidationPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/usuarios"
            element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <AdminUsersPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/agendamentos"
            element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <AdminBookingsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/pagamentos"
            element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <AdminPaymentsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/denuncias"
            element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <AdminComplaintsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/auditoria"
            element={
              <ProtectedRoute allowedRoles={['ADMIN']}>
                <AdminAuditPage />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<RootRedirect />} />
            </Routes>
          </BrowserRouter>
        </AuthProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;
