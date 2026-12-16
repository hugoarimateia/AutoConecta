import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import logoAutoConecta from '../assets/logo-autoconecta.png';
import { useAuth } from '../contexts/AuthContext';
import { getInitials } from '../utils/format';
import {
  AlertIcon,
  CalendarIcon,
  CarIcon,
  ChatIcon,
  DocumentIcon,
  HomeIcon,
  LogoutIcon,
  SearchIcon,
  SettingsIcon,
  ShieldIcon,
  StarIcon,
  UsersIcon,
  WalletIcon,
} from './Icons';

interface NavEntry {
  to: string;
  label: string;
  shortLabel?: string;
  icon: React.ReactNode;
  end?: boolean;
  mobilePrimary?: boolean;
}

const CANDIDATE_NAV: NavEntry[] = [
  { to: '/candidato', label: 'Início', icon: <HomeIcon />, end: true, mobilePrimary: true },
  { to: '/candidato/buscar', label: 'Buscar instrutores', shortLabel: 'Buscar', icon: <SearchIcon />, mobilePrimary: true },
  { to: '/candidato/aulas', label: 'Minhas aulas', shortLabel: 'Aulas', icon: <CalendarIcon />, mobilePrimary: true },
  { to: '/candidato/progresso', label: 'Meu progresso', shortLabel: 'Progresso', icon: <DocumentIcon /> },
  { to: '/candidato/pagamentos', label: 'Pagamentos', icon: <WalletIcon /> },
  { to: '/candidato/avaliacoes', label: 'Avaliações', icon: <StarIcon /> },
  { to: '/candidato/mensagens', label: 'Mensagens', shortLabel: 'Chat', icon: <ChatIcon />, mobilePrimary: true },
  { to: '/candidato/denuncias', label: 'Denúncias', icon: <AlertIcon /> },
  { to: '/candidato/perfil', label: 'Meu perfil', shortLabel: 'Perfil', icon: <SettingsIcon />, mobilePrimary: true },
];

const INSTRUCTOR_NAV: NavEntry[] = [
  { to: '/instrutor', label: 'Início', icon: <HomeIcon />, end: true, mobilePrimary: true },
  { to: '/instrutor/agenda', label: 'Solicitações e agenda', shortLabel: 'Agenda', icon: <CalendarIcon />, mobilePrimary: true },
  { to: '/instrutor/disponibilidade', label: 'Disponibilidade', shortLabel: 'Horários', icon: <DocumentIcon /> },
  { to: '/instrutor/aulas', label: 'Registro de aulas', shortLabel: 'Registrar', icon: <StarIcon />, mobilePrimary: true },
  { to: '/instrutor/veiculos', label: 'Meus veículos', shortLabel: 'Veículos', icon: <CarIcon /> },
  { to: '/instrutor/credenciais', label: 'Credenciais e docs', shortLabel: 'Credenciais', icon: <ShieldIcon /> },
  { to: '/instrutor/financeiro', label: 'Financeiro', icon: <WalletIcon />, mobilePrimary: true },
  { to: '/instrutor/mensagens', label: 'Mensagens', shortLabel: 'Chat', icon: <ChatIcon /> },
  { to: '/instrutor/perfil', label: 'Configurações', shortLabel: 'Perfil', icon: <SettingsIcon />, mobilePrimary: true },
];

const ADMIN_NAV: NavEntry[] = [
  { to: '/admin', label: 'Visão geral', shortLabel: 'Início', icon: <HomeIcon />, end: true, mobilePrimary: true },
  { to: '/admin/validacao', label: 'Validação profissional', shortLabel: 'Validação', icon: <ShieldIcon />, mobilePrimary: true },
  { to: '/admin/usuarios', label: 'Usuários', icon: <UsersIcon /> },
  { to: '/admin/agendamentos', label: 'Agendamentos', shortLabel: 'Aulas', icon: <CalendarIcon />, mobilePrimary: true },
  { to: '/admin/pagamentos', label: 'Pagamentos demo', shortLabel: 'Pagamentos', icon: <WalletIcon /> },
  { to: '/admin/denuncias', label: 'Denúncias', icon: <AlertIcon />, mobilePrimary: true },
  { to: '/admin/auditoria', label: 'Auditoria', icon: <DocumentIcon />, mobilePrimary: true },
];

export function AppShell({
  sectionTitle,
  children,
}: {
  sectionTitle: string;
  children: React.ReactNode;
}) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const navItems =
    user?.perfil === 'ADMIN'
      ? ADMIN_NAV
      : user?.perfil === 'INSTRUTOR'
      ? INSTRUCTOR_NAV
      : CANDIDATE_NAV;

  const areaLabel =
    user?.perfil === 'ADMIN'
      ? 'Área do administrador'
      : user?.perfil === 'INSTRUTOR'
      ? 'Área do instrutor'
      : 'Área do candidato';

  const rolePathLabel =
    user?.perfil === 'ADMIN'
      ? 'administrador'
      : user?.perfil === 'INSTRUTOR'
      ? 'instrutor'
      : 'candidato';

  async function handleLogout() {
    await logout();
    navigate('/login', { replace: true });
  }

  return (
    <>
      {/* Cabeçalho mobile */}
      <header className="mobile-header">
        <img className="brand-img" src={logoAutoConecta} alt="AutoConecta" />
        <div className="row" style={{ gap: 8 }}>
          <span className="chip gray">Acadêmico</span>
          <button type="button" className="btn btn-outline btn-sm" onClick={handleLogout}>
            Sair
          </button>
        </div>
      </header>

      <div className="shell">
        <aside className="side" aria-label="Menu principal">
          <img className="brand-img" src={logoAutoConecta} alt="AutoConecta" />
          <div className="eyebrow">{areaLabel}</div>
          <nav className="nav">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
              >
                {item.icon}
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>
          <div className="spacer" />
          <div className="nav">
            <button type="button" className="nav-item" onClick={handleLogout}>
              <LogoutIcon />
              <span>Sair</span>
            </button>
          </div>
        </aside>

        <main className="main-area">
          <header className="topbar">
            <div className="eyebrow">
              AutoConecta / {rolePathLabel} / {sectionTitle}
            </div>
            <div className="row">
              <span className="chip gray">Ambiente acadêmico • UEPB</span>
              <span className="muted" style={{ fontSize: 12.5 }}>
                {user?.nome}
              </span>
              <span className="avatar" title={user?.nome}>
                {getInitials(user?.nome)}
              </span>
            </div>
          </header>

          {children}

          <footer className="foot">
            AutoConecta V1.0 • Projeto Acadêmico UEPB • Pagamentos e registros internos com caráter
            demonstrativo (RN04 e RN07).
          </footer>
        </main>
      </div>

      {/* Navegação inferior mobile */}
      <nav className="mobile-bottom-nav" aria-label="Navegação rápida">
        {navItems
          .filter((n) => n.mobilePrimary)
          .slice(0, 5)
          .map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `mobile-bottom-link${isActive ? ' active' : ''}`}
            >
              {item.icon}
              <span>{item.shortLabel || item.label}</span>
            </NavLink>
          ))}
      </nav>
    </>
  );
}
