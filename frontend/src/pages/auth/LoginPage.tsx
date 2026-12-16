import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import logoAutoConecta from '../../assets/logo-autoconecta.png';
import { getHomePathForRole, useAuth } from '../../contexts/AuthContext';
import { ApiError } from '../../services/api';
import { ErrorBanner } from '../../components/Feedback';

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const user = await login(email, senha);
      navigate(getHomePathForRole(user.perfil), { replace: true });
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Não foi possível entrar. Tente novamente.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card stack">
        <div style={{ textAlign: 'center' }}>
          <img
            src={logoAutoConecta}
            alt="AutoConecta"
            style={{ width: 210, height: 'auto', margin: '0 auto 10px', display: 'block' }}
          />
          <p className="muted">Encontre o instrutor ideal para suas aulas práticas de direção.</p>
        </div>

        <div className="auth-tabs" role="tablist" aria-label="Modo de acesso">
          <Link to="/login" className="auth-tab active" aria-current="page">
            Entrar
          </Link>
          <Link to="/cadastro" className="auth-tab">
            Cadastrar
          </Link>
        </div>

        <div>
          <h1 style={{ fontSize: '1.45rem' }}>Bem-vindo!</h1>
          <p className="muted" style={{ marginTop: 4 }}>
            Faça login com seu e-mail e senha cadastrados.
          </p>
        </div>

        <ErrorBanner message={error} />

        <form onSubmit={handleSubmit} className="stack" noValidate>
          <div className="form-group">
            <label className="form-label" htmlFor="login-email">
              E-mail <span aria-hidden="true">*</span>
            </label>
            <input
              id="login-email"
              name="email"
              type="email"
              required
              autoComplete="username"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              placeholder="seu.email@exemplo.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="login-password">
              Senha <span aria-hidden="true">*</span>
            </label>
            <div className="password-wrap">
              <input
                id="login-password"
                name="senha"
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete="current-password"
                placeholder="Sua senha"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
              />
              <button
                type="button"
                className="password-toggle"
                aria-pressed={showPassword}
                aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? 'Ocultar' : 'Ver'}
              </button>
            </div>
          </div>

          <button type="submit" className="btn btn-block" disabled={submitting}>
            {submitting ? 'Entrando...' : 'Entrar'}
          </button>
        </form>

        <p style={{ textAlign: 'center', fontSize: 13 }} className="muted">
          Não tem uma conta? <Link to="/cadastro">Cadastre-se</Link> •{' '}
          <Link to="/termos">Termos e privacidade</Link>
        </p>
      </div>
    </div>
  );
}
