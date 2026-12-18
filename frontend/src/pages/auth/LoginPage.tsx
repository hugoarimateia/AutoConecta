import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ErrorBanner } from '../../components/Feedback';
import { ShieldIcon } from '../../components/Icons';
import { BrandLogo, Button, FormField, Input, PasswordInput, ThemeSwitcher } from '../../components/ui';
import { getHomePathForRole, useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';
import { prefetchRoute } from '../../routes/lazyPages';
import { ApiError } from '../../services/api';

export function LoginPage() {
  const { user, loading: authLoading, login } = useAuth();
  const { pushToast } = useToast();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && user) {
      navigate(getHomePathForRole(user.perfil), { replace: true });
    }
  }, [authLoading, user, navigate]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (submitting) return;
    setError(null);
    setSubmitting(true);
    try {
      const loggedUser = await login(email, senha);
      pushToast(`Bem-vindo, ${loggedUser.nome}!`, 'success');
      navigate(getHomePathForRole(loggedUser.perfil), { replace: true });
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Não foi possível autenticar.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-shell ac-reveal">
        <aside className="auth-brand-aside">
          <div className="stack">
            <Link to="/" aria-label="Voltar para a página inicial" style={{ width: 'fit-content' }}>
              <BrandLogo variant="dark" size="lg" priority />
            </Link>
            <h2 style={{ fontSize: '1.65rem', lineHeight: 1.2, color: '#ffffff' }}>
              Formação prática com transparência, agenda segura e foco no aluno.
            </h2>
            <p style={{ color: '#b5b5be', fontSize: '0.94rem' }}>
              Acesse seu painel como candidato, instrutor autônomo ou administrador para acompanhar
              agendamentos, veículos, credenciais e evolução técnica.
            </p>
          </div>

          <div className="stack-sm">
            <div className="row" style={{ gap: 10, color: '#ffd447', fontWeight: 600 }}>
              <ShieldIcon />
              <span>Sessão protegida com cookies HttpOnly e validação RBAC</span>
            </div>
            <small style={{ color: '#9e9ea8' }}>
              Universidade Estadual da Paraíba (UEPB) · Projeto Acadêmico AutoConecta
            </small>
          </div>
        </aside>

        <div className="auth-card stack" style={{ width: '100%' }}>
          <div className="row between">
            <Link to="/" className="btn btn-ghost btn-sm" style={{ paddingInline: 8 }}>
              ← Início
            </Link>
            <ThemeSwitcher mode="compact" />
          </div>

          <div className="auth-mobile-brand">
            <BrandLogo variant="auto" size="md" priority />
          </div>

          <div className="auth-tabs" role="tablist" aria-label="Acesso">
            <span className="auth-tab active" aria-current="page">
              Entrar
            </span>
            <Link
              to="/cadastro"
              className="auth-tab"
              onMouseEnter={() => prefetchRoute('/cadastro')}
              onFocus={() => prefetchRoute('/cadastro')}
            >
              Criar conta
            </Link>
          </div>

          <div className="stack-sm" style={{ gap: 4 }}>
            <h1>Bem-vindo de volta</h1>
            <p className="muted">Informe suas credenciais para acessar seu painel.</p>
          </div>

          <ErrorBanner message={error} />

          <form onSubmit={handleSubmit} className="stack">
            <FormField id="login-email" label="E-mail" required>
              <Input
                id="login-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                autoCapitalize="none"
                placeholder="seu.email@exemplo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </FormField>

            <FormField id="login-password" label="Senha" required>
              <PasswordInput
                id="login-password"
                name="senha"
                required
                autoComplete="current-password"
                placeholder="Digite sua senha"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
              />
            </FormField>

            <Button type="submit" block loading={submitting}>
              {submitting ? 'Autenticando...' : 'Entrar'}
            </Button>
          </form>

          <p className="muted" style={{ fontSize: 12.5, textAlign: 'center' }}>
            Ao acessar, você concorda com os{' '}
            <Link to="/termos">Termos de Uso e Aviso de Privacidade</Link>.
          </p>
        </div>
      </div>
    </div>
  );
}
