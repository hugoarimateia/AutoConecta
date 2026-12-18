import React from 'react';

const prefetched = new Set<string>();

export const pageLoaders = {
  landing: () => import('../pages/public/LandingPage').then((m) => ({ default: m.LandingPage })),
  login: () => import('../pages/auth/LoginPage').then((m) => ({ default: m.LoginPage })),
  register: () => import('../pages/auth/RegisterPage').then((m) => ({ default: m.RegisterPage })),
  legal: () => import('../pages/auth/LegalPage').then((m) => ({ default: m.LegalPage })),

  candidateHome: () => import('../pages/candidato/CandidateHomePage').then((m) => ({ default: m.CandidateHomePage })),
  candidateSearch: () => import('../pages/candidato/SearchInstructorsPage').then((m) => ({ default: m.SearchInstructorsPage })),
  candidateInstructorProfile: () =>
    import('../pages/candidato/InstructorProfilePage').then((m) => ({ default: m.InstructorProfilePage })),
  candidateBook: () => import('../pages/candidato/BookLessonPage').then((m) => ({ default: m.BookLessonPage })),
  candidateBookings: () => import('../pages/candidato/CandidateBookingsPage').then((m) => ({ default: m.CandidateBookingsPage })),
  candidateProgress: () => import('../pages/candidato/CandidateProgressPage').then((m) => ({ default: m.CandidateProgressPage })),
  candidatePayments: () => import('../pages/candidato/CandidatePaymentsPage').then((m) => ({ default: m.CandidatePaymentsPage })),
  candidateReviews: () => import('../pages/candidato/CandidateReviewsPage').then((m) => ({ default: m.CandidateReviewsPage })),
  candidateMessages: () => import('../pages/candidato/CandidateMessagesPage').then((m) => ({ default: m.CandidateMessagesPage })),
  candidateComplaints: () => import('../pages/candidato/CandidateComplaintsPage').then((m) => ({ default: m.CandidateComplaintsPage })),
  candidateProfile: () => import('../pages/candidato/CandidateProfilePage').then((m) => ({ default: m.CandidateProfilePage })),

  instructorDashboard: () =>
    import('../pages/instrutor/InstructorDashboardPage').then((m) => ({ default: m.InstructorDashboardPage })),
  instructorSchedule: () =>
    import('../pages/instrutor/InstructorSchedulePage').then((m) => ({ default: m.InstructorSchedulePage })),
  instructorAvailability: () =>
    import('../pages/instrutor/InstructorAvailabilityPage').then((m) => ({ default: m.InstructorAvailabilityPage })),
  instructorLessonLog: () =>
    import('../pages/instrutor/InstructorLessonLogPage').then((m) => ({ default: m.InstructorLessonLogPage })),
  instructorVehicles: () =>
    import('../pages/instrutor/InstructorVehiclesPage').then((m) => ({ default: m.InstructorVehiclesPage })),
  instructorCredentials: () =>
    import('../pages/instrutor/InstructorCredentialsPage').then((m) => ({ default: m.InstructorCredentialsPage })),
  instructorFinance: () =>
    import('../pages/instrutor/InstructorFinancePage').then((m) => ({ default: m.InstructorFinancePage })),
  instructorMessages: () =>
    import('../pages/instrutor/InstructorMessagesPage').then((m) => ({ default: m.InstructorMessagesPage })),
  instructorProfile: () =>
    import('../pages/instrutor/InstructorProfilePage').then((m) => ({ default: m.InstructorProfilePage })),

  adminDashboard: () => import('../pages/admin/AdminDashboardPage').then((m) => ({ default: m.AdminDashboardPage })),
  adminValidation: () => import('../pages/admin/AdminValidationPage').then((m) => ({ default: m.AdminValidationPage })),
  adminUsers: () => import('../pages/admin/AdminUsersPage').then((m) => ({ default: m.AdminUsersPage })),
  adminBookings: () => import('../pages/admin/AdminBookingsPage').then((m) => ({ default: m.AdminBookingsPage })),
  adminPayments: () => import('../pages/admin/AdminPaymentsPage').then((m) => ({ default: m.AdminPaymentsPage })),
  adminComplaints: () => import('../pages/admin/AdminComplaintsPage').then((m) => ({ default: m.AdminComplaintsPage })),
  adminAudit: () => import('../pages/admin/AdminAuditPage').then((m) => ({ default: m.AdminAuditPage })),
};

const ROUTE_PREFETCH_MAP: Array<[string, () => Promise<unknown>]> = [
  ['/login', pageLoaders.login],
  ['/cadastro', pageLoaders.register],
  ['/termos', pageLoaders.legal],
  ['/candidato/buscar', pageLoaders.candidateSearch],
  ['/candidato/aulas', pageLoaders.candidateBookings],
  ['/candidato/progresso', pageLoaders.candidateProgress],
  ['/candidato/pagamentos', pageLoaders.candidatePayments],
  ['/candidato/avaliacoes', pageLoaders.candidateReviews],
  ['/candidato/mensagens', pageLoaders.candidateMessages],
  ['/candidato/denuncias', pageLoaders.candidateComplaints],
  ['/candidato/perfil', pageLoaders.candidateProfile],
  ['/candidato', pageLoaders.candidateHome],
  ['/instrutor/agenda', pageLoaders.instructorSchedule],
  ['/instrutor/disponibilidade', pageLoaders.instructorAvailability],
  ['/instrutor/aulas', pageLoaders.instructorLessonLog],
  ['/instrutor/veiculos', pageLoaders.instructorVehicles],
  ['/instrutor/credenciais', pageLoaders.instructorCredentials],
  ['/instrutor/financeiro', pageLoaders.instructorFinance],
  ['/instrutor/mensagens', pageLoaders.instructorMessages],
  ['/instrutor/perfil', pageLoaders.instructorProfile],
  ['/instrutor', pageLoaders.instructorDashboard],
  ['/admin/validacao', pageLoaders.adminValidation],
  ['/admin/usuarios', pageLoaders.adminUsers],
  ['/admin/agendamentos', pageLoaders.adminBookings],
  ['/admin/pagamentos', pageLoaders.adminPayments],
  ['/admin/denuncias', pageLoaders.adminComplaints],
  ['/admin/auditoria', pageLoaders.adminAudit],
  ['/admin', pageLoaders.adminDashboard],
];

export function prefetchRoute(pathname: string): void {
  const clean = pathname.split('?')[0];
  if (prefetched.has(clean)) return;

  let loader: (() => Promise<unknown>) | undefined;
  if (clean === '/') {
    loader = pageLoaders.landing;
  } else if (clean.startsWith('/candidato/instrutores/')) {
    loader = pageLoaders.candidateInstructorProfile;
  } else if (clean.startsWith('/candidato/agendar/')) {
    loader = pageLoaders.candidateBook;
  } else {
    loader = ROUTE_PREFETCH_MAP.find(([prefix]) => clean === prefix || clean.startsWith(`${prefix}/`))?.[1];
  }

  if (loader) {
    prefetched.add(clean);
    void loader().catch(() => {
      prefetched.delete(clean);
    });
  }
}

export const LazyLandingPage = React.lazy(pageLoaders.landing);
export const LazyLoginPage = React.lazy(pageLoaders.login);
export const LazyRegisterPage = React.lazy(pageLoaders.register);
export const LazyLegalPage = React.lazy(pageLoaders.legal);

export const LazyCandidateHomePage = React.lazy(pageLoaders.candidateHome);
export const LazySearchInstructorsPage = React.lazy(pageLoaders.candidateSearch);
export const LazyPublicInstructorProfilePage = React.lazy(pageLoaders.candidateInstructorProfile);
export const LazyBookLessonPage = React.lazy(pageLoaders.candidateBook);
export const LazyCandidateBookingsPage = React.lazy(pageLoaders.candidateBookings);
export const LazyCandidateProgressPage = React.lazy(pageLoaders.candidateProgress);
export const LazyCandidatePaymentsPage = React.lazy(pageLoaders.candidatePayments);
export const LazyCandidateReviewsPage = React.lazy(pageLoaders.candidateReviews);
export const LazyCandidateMessagesPage = React.lazy(pageLoaders.candidateMessages);
export const LazyCandidateComplaintsPage = React.lazy(pageLoaders.candidateComplaints);
export const LazyCandidateProfilePage = React.lazy(pageLoaders.candidateProfile);

export const LazyInstructorDashboardPage = React.lazy(pageLoaders.instructorDashboard);
export const LazyInstructorSchedulePage = React.lazy(pageLoaders.instructorSchedule);
export const LazyInstructorAvailabilityPage = React.lazy(pageLoaders.instructorAvailability);
export const LazyInstructorLessonLogPage = React.lazy(pageLoaders.instructorLessonLog);
export const LazyInstructorVehiclesPage = React.lazy(pageLoaders.instructorVehicles);
export const LazyInstructorCredentialsPage = React.lazy(pageLoaders.instructorCredentials);
export const LazyInstructorFinancePage = React.lazy(pageLoaders.instructorFinance);
export const LazyInstructorMessagesPage = React.lazy(pageLoaders.instructorMessages);
export const LazyInstructorProfilePage = React.lazy(pageLoaders.instructorProfile);

export const LazyAdminDashboardPage = React.lazy(pageLoaders.adminDashboard);
export const LazyAdminValidationPage = React.lazy(pageLoaders.adminValidation);
export const LazyAdminUsersPage = React.lazy(pageLoaders.adminUsers);
export const LazyAdminBookingsPage = React.lazy(pageLoaders.adminBookings);
export const LazyAdminPaymentsPage = React.lazy(pageLoaders.adminPayments);
export const LazyAdminComplaintsPage = React.lazy(pageLoaders.adminComplaints);
export const LazyAdminAuditPage = React.lazy(pageLoaders.adminAudit);
