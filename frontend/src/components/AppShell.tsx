import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { prefetchRoute } from '../routes/lazyPages';
import {
  AlertIcon,
  CalendarIcon,
  CarIcon,
  ChatIcon,
  DocumentIcon,
  HomeIcon,
  LogoutIcon,
  MenuIcon,
  SearchIcon,
  SettingsIcon,
  ShieldIcon,
  StarIcon,
  UsersIcon,
  WalletIcon,
} from './Icons';
import { Avatar, BrandLogo, Breadcrumb, Button, Drawer, ThemeSwitcher } from './ui';

interface NavItem {
  to: string;
  label: string;
  shortLabel?: string;
  icon: React.ReactNode;
  end?: boolean;
  mobilePrimary?: boolean;
}

const CANDIDATE_NAV: NavItem[] = [
  { to: '/candidato', label: 'Início', icon: <HomeIcon />, end: true, mobilePrimary: true },
  { to: '/candidato/buscar', label: 'Buscar instrutores', shortLabel: 'Buscar', icon: <SearchIcon />, mobilePrimary: true },
  { to: '/candidato/aulas', label: 'Minhas aulas', shortLabel: 'Aulas', icon: <CalendarIcon />, mobilePrimary: true },
  { to: '/candidato/mensagens', label: 'Mensagens', shortLabel: 'Chat', icon: <ChatIcon />, mobilePrimary: true },
  { to: '/candidato/progresso', label: 'Meu progresso', shortLabel: 'Progresso', icon: <DocumentIcon /> },
  { to: '/candidato/pagamentos', label: 'Pagamentos', icon: <WalletIcon /> },
  { to: '/candidato/avaliacoes', label: 'Avaliações', icon: <StarIcon /> },
  { to: '/candidato/denuncias', label: 'Denúncias', icon: <AlertIcon /> },
  { to: '/candidato/perfil', label: 'Meu perfil', shortLabel: 'Perfil', icon: <SettingsIcon /> },
];

const INSTRUCTOR_NAV: NavItem[] = [
  { to: '/instrutor', label: 'Início', icon: <HomeIcon />, end: true, mobilePrimary: true },
  { to: '/instrutor/agenda', label: 'Solicitações e agenda', shortLabel: 'Agenda', icon: <CalendarIcon />, mobilePrimary: true },
  { to: '/instrutor/aulas', label: 'Registro de aulas', shortLabel: 'Registrar', icon: <StarIcon />, mobilePrimary: true },
  { to: '/instrutor/financeiro', label: 'Financeiro', icon: <WalletIcon />, mobilePrimary: true },
  { to: '/instrutor/disponibilidade', label: 'Disponibilidade', shortLabel: 'Horários', icon: <DocumentIcon /> },
  { to: '/instrutor/veiculos', label: 'Meus veículos', shortLabel: 'Veículos', icon: <CarIcon /> },
  { to: '/instrutor/credenciais', label: 'Credenciais e docs', shortLabel: 'Credenciais', icon: <ShieldIcon /> },
  { to: '/instrutor/mensagens', label: 'Mensagens', shortLabel: 'Chat', icon: <ChatIcon /> },
  { to: '/instrutor/perfil', label: 'Configurações', shortLabel: 'Perfil', icon: <SettingsIcon /> },
];

const ADMIN_NAV: NavItem[] = [
  { to: '/admin', label: 'Visão geral', shortLabel: 'Início', icon: <HomeIcon />, end: true, mobilePrimary: true },
  { to: '/admin/validacao', label: 'Validação profissional', shortLabel: 'Validação', icon: <ShieldIcon />, mobilePrimary: true },
  { to: '/admin/agendamentos', label: 'Agendamentos', shortLabel: 'Aulas', icon: <CalendarIcon />, mobilePrimary: true },
  { to: '/admin/denuncias', label: 'Denúncias', icon: <AlertIcon />, mobilePrimary: true },
  { to: '/admin/usuarios', label: 'Usuários', icon: <UsersIcon /> },
  { to: '/admin/pagamentos', label: 'Pagamentos demo', shortLabel: 'Pagamentos', icon: <WalletIcon /> },
  { to: '/admin/auditoria', label: 'Auditoria', icon: <DocumentIcon /> },
];

function roleLabel(perfil?: string): string {
  if (perfil === 'ADMIN') return 'Administrador';
  if (perfil === 'INSTRUTOR') return 'Instrutor Autônomo';
  return 'Candidato';
}

function roleRootPath(perfil?: string): string {
  if (perfil === 'ADMIN') return '/admin';
  if (perfil === 'INSTRUTOR') return '/instrutor';
  return '/candidato';
}

interface AppShellContextValue {
  setNestedTitle: (title?: string) => void;
}

const AppShellContext = createContext<AppShellContextValue | null>(null);

export function AppShell({
  sectionTitle,
  isPersistentRoot = false,
  children,
}: {
  sectionTitle?: string;
  isPersistentRoot?: boolean;
  children: React.ReactNode;
}) {
  const parentShell = useContext(AppShellContext);
  const location = useLocation();
  const [nestedTitle, setNestedTitle] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (!isPersistentRoot && parentShell) {
      parentShell.setNestedTitle(sectionTitle);
      return () => parentShell.setNestedTitle(undefined);
    }
    return undefined;
  }, [isPersistentRoot, parentShell, sectionTitle]);

  // Quando envolvido pelo shell persistente de rota, preserva sidebar/topbar montados e anima apenas o conteúdo
  if (!isPersistentRoot && parentShell) {
    return (
      <div key={location.pathname} className="ac-page-enter">
        {children}
      </div>
    );
  }

  return (
    <PersistentAppShellInner
      sectionTitle={nestedTitle || sectionTitle}
      setNestedTitle={setNestedTitle}
    >
      {children}
    </PersistentAppShellInner>
  );
}

function PersistentAppShellInner({
  sectionTitle,
  setNestedTitle,
  children,
}: {
  sectionTitle?: string;
  setNestedTitle: (title?: string) => void;
  children: React.ReactNode;
}) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const navItems = useMemo(() => {
    if (user?.perfil === 'ADMIN') return ADMIN_NAV;
    if (user?.perfil === 'INSTRUTOR') return INSTRUCTOR_NAV;
    return CANDIDATE_NAV;
  }, [user?.perfil]);

  const primaryMobileItems = useMemo(
    () => navItems.filter((item) => item.mobilePrimary).slice(0, 4),
    [navItems]
  );

  const activeItem = useMemo(() => {
    return navItems.find((item) => {
      if (item.end) return location.pathname === item.to;
      return location.pathname === item.to || location.pathname.startsWith(`${item.to}/`);
    });
  }, [location.pathname, navItems]);

  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  async function handleLogout() {
    setDrawerOpen(false);
    await logout();
    navigate('/login');
  }

  const rootPath = roleRootPath(user?.perfil);
  const currentLabel = sectionTitle || activeItem?.label || 'Painel';

  const breadcrumbItems =
    location.pathname === rootPath
      ? [{ label: roleLabel(user?.perfil) }, { label: currentLabel }]
      : [
          { label: roleLabel(user?.perfil), to: rootPath },
          { label: currentLabel },
        ];

  const shellCtxValue = useMemo(() => ({ setNestedTitle }), [setNestedTitle]);

  return (
    <AppShellContext.Provider value={shellCtxValue}>
      <a href="#main-content" className="skip-link">
        Pular para o conteúdo principal
      </a>

      <div className="shell">
        <aside className="side" aria-label="Menu principal">
          <div className="side-brand row between">
            <BrandLogo variant="auto" size="md" priority />
          </div>

          <div className="side-user-card">
            <Avatar name={user?.nome} />
            <div style={{ minWidth: 0 }}>
              <div
                style={{
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {user?.nome || 'Usuário'}
              </div>
              <small>{roleLabel(user?.perfil)}</small>
            </div>
          </div>

          <div className="eyebrow" style={{ padding: '4px 8px 0' }}>
            Navegação
          </div>

          <nav className="nav" aria-label="Rotas do perfil">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onMouseEnter={() => prefetchRoute(item.to)}
                onFocus={() => prefetchRoute(item.to)}
                className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
              >
                {item.icon}
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="spacer" />

          <div className="stack-sm" style={{ paddingTop: 12, borderTop: '1px solid var(--border-subtle)' }}>
            <Button variant="outline" block onClick={handleLogout} style={{ justifyContent: 'flex-start' }}>
              <LogoutIcon />
              <span>Sair</span>
            </Button>
            <small style={{ paddingInline: 6 }}>
              AutoConecta · Plataforma de Formação Prática
            </small>
          </div>
        </aside>

        <div style={{ minWidth: 0, display: 'flex', flexDirection: 'column' }}>
          <header className="mobile-header">
            <div className="row" style={{ gap: 8, flexWrap: 'nowrap', minWidth: 0 }}>
              <button
                type="button"
                className="btn btn-outline btn-sm btn-icon"
                onClick={() => setDrawerOpen(true)}
                aria-label="Abrir menu de navegação"
                aria-expanded={drawerOpen}
                aria-controls="app-nav-drawer"
              >
                <MenuIcon />
              </button>
              <BrandLogo variant="auto" size="sm" priority />
            </div>

            <div className="row" style={{ gap: 8, flexWrap: 'nowrap' }}>
              <ThemeSwitcher mode="compact" />
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogoutIcon />
                <span>Sair</span>
              </Button>
            </div>
          </header>

          <main id="main-content" className="main-area">
            <div className="topbar">
              <div className="stack-sm" style={{ gap: 4 }}>
                <Breadcrumb items={breadcrumbItems} />
                {sectionTitle && (
                  <span style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                    {sectionTitle}
                  </span>
                )}
              </div>
              <div className="row" style={{ gap: 10 }}>
                <ThemeSwitcher mode="compact" />
              </div>
            </div>

            {children}
          </main>
        </div>

        <nav className="mobile-bottom-nav" aria-label="Navegação rápida">
          {primaryMobileItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onTouchStart={() => prefetchRoute(item.to)}
              onFocus={() => prefetchRoute(item.to)}
              className={({ isActive }) => `mobile-bottom-link ${isActive ? 'active' : ''}`}
            >
              {item.icon}
              <span>{item.shortLabel || item.label}</span>
            </NavLink>
          ))}
          <button
            type="button"
            className={`mobile-bottom-link ${drawerOpen ? 'active' : ''}`}
            onClick={() => setDrawerOpen(true)}
            aria-label="Mais opções de navegação"
            aria-expanded={drawerOpen}
            aria-controls="app-nav-drawer"
          >
            <MenuIcon />
            <span>Mais</span>
          </button>
        </nav>

        <Drawer
          id="app-nav-drawer"
          open={drawerOpen}
          title="Menu AutoConecta"
          side="left"
          onClose={() => setDrawerOpen(false)}
        >
          <div className="side-user-card">
            <Avatar name={user?.nome} />
            <div style={{ minWidth: 0 }}>
              <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{user?.nome || 'Usuário'}</div>
              <small>{roleLabel(user?.perfil)}</small>
            </div>
          </div>

          <div className="stack-sm">
            <div className="eyebrow">Aparência</div>
            <ThemeSwitcher mode="full" />
          </div>

          <nav className="nav" aria-label="Todas as páginas">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onMouseEnter={() => prefetchRoute(item.to)}
                onClick={() => setDrawerOpen(false)}
                className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
              >
                {item.icon}
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>

          <div style={{ paddingTop: 8, borderTop: '1px solid var(--border-subtle)' }}>
            <Button variant="outline" block onClick={handleLogout} style={{ justifyContent: 'flex-start' }}>
              <LogoutIcon />
              <span>Encerrar sessão</span>
            </Button>
          </div>
        </Drawer>
      </div>
    </AppShellContext.Provider>
  );
}
