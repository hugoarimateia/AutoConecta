import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import logoAutoConecta from '../../assets/logo-autoconecta.png';
import { getHomePathForRole, useAuth } from '../../contexts/AuthContext';
import { ApiError } from '../../services/api';
import { ErrorBanner } from '../../components/Feedback';

export function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [perfil, setPerfil] = useState<'CANDIDATO' | 'INSTRUTOR'>('CANDIDATO');
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  const [municipio, setMunicipio] = useState('Patos');
  const [uf, setUf] = useState('PB');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');

  // Candidato
  const [objetivo, setObjetivo] = useState('PRIMEIRA_HABILITACAO');
  const [categoria, setCategoria] = useState('B');

  // Instrutor
  const [precoHora, setPrecoHora] = useState('80');
  const [regiaoAtuacao, setRegiaoAtuacao] = useState('');
  const [autorizacaoNumero, setAutorizacaoNumero] = useState('');
  const [autorizacaoValidade, setAutorizacaoValidade] = useState('');
  const [bio, setBio] = useState('');

  const [aceitaTermos, setAceitaTermos] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (senha !== confirmarSenha) {
      setError('A confirmação de senha não confere.');
      return;
    }
    if (!aceitaTermos) {
      setError('É necessário aceitar os termos demonstrativos de uso e privacidade.');
      return;
    }
    setSubmitting(true);
    try {
      const user = await register({
        nome,
        email,
        telefone,
        municipio,
        uf: uf.toUpperCase(),
        perfil,
        senha,
        confirmarSenha,
        objetivo: perfil === 'CANDIDATO' ? objetivo : undefined,
        categoria: perfil === 'CANDIDATO' ? categoria : undefined,
        preco_hora: perfil === 'INSTRUTOR' ? Number(precoHora) : undefined,
        regiao_atuacao: perfil === 'INSTRUTOR' ? regiaoAtuacao : undefined,
        autorizacao_numero: perfil === 'INSTRUTOR' ? autorizacaoNumero : undefined,
        autorizacao_validade: perfil === 'INSTRUTOR' ? autorizacaoValidade : undefined,
        bio: perfil === 'INSTRUTOR' ? bio : undefined,
        aceitaTermos,
      });
      navigate(getHomePathForRole(user.perfil), { replace: true });
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Erro ao concluir cadastro.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card stack" style={{ width: 'min(560px, 100%)' }}>
        <div style={{ textAlign: 'center' }}>
          <img
            src={logoAutoConecta}
            alt="AutoConecta"
            style={{ width: 190, height: 'auto', margin: '0 auto 8px', display: 'block' }}
          />
          <p className="muted">Crie sua conta como candidato ou instrutor prático.</p>
        </div>

        <div className="auth-tabs">
          <Link to="/login" className="auth-tab">
            Entrar
          </Link>
          <Link to="/cadastro" className="auth-tab active" aria-current="page">
            Cadastrar
          </Link>
        </div>

        <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
          <legend className="form-label" style={{ marginBottom: 8 }}>
            Selecione seu perfil de acesso
          </legend>
          <div className="grid g2">
            <label
              className="panel-compact row"
              style={{
                cursor: 'pointer',
                borderColor: perfil === 'CANDIDATO' ? 'var(--accent)' : undefined,
              }}
            >
              <input
                type="radio"
                name="perfil"
                value="CANDIDATO"
                checked={perfil === 'CANDIDATO'}
                onChange={() => setPerfil('CANDIDATO')}
              />
              <div>
                <strong>Candidato</strong>
                <br />
                <small>Buscar instrutores e agendar aulas</small>
              </div>
            </label>
            <label
              className="panel-compact row"
              style={{
                cursor: 'pointer',
                borderColor: perfil === 'INSTRUTOR' ? 'var(--accent)' : undefined,
              }}
            >
              <input
                type="radio"
                name="perfil"
                value="INSTRUTOR"
                checked={perfil === 'INSTRUTOR'}
                onChange={() => setPerfil('INSTRUTOR')}
              />
              <div>
                <strong>Instrutor</strong>
                <br />
                <small>Oferecer aulas após validação (RN01)</small>
              </div>
            </label>
          </div>
        </fieldset>

        <ErrorBanner message={error} />

        <form onSubmit={handleSubmit} className="stack">
          <div className="form-group">
            <label className="form-label" htmlFor="reg-nome">
              Nome completo *
            </label>
            <input
              id="reg-nome"
              name="nome"
              type="text"
              required
              minLength={3}
              autoComplete="name"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
            />
          </div>

          <div className="grid g2">
            <div className="form-group">
              <label className="form-label" htmlFor="reg-email">
                E-mail *
              </label>
              <input
                id="reg-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                autoCapitalize="none"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="reg-tel">
                Telefone *
              </label>
              <input
                id="reg-tel"
                name="telefone"
                type="tel"
                required
                autoComplete="tel"
                placeholder="(83) 99999-0000"
                value={telefone}
                onChange={(e) => setTelefone(e.target.value)}
              />
            </div>
          </div>

          <div className="grid g2">
            <div className="form-group">
              <label className="form-label" htmlFor="reg-mun">
                Município *
              </label>
              <input
                id="reg-mun"
                name="municipio"
                type="text"
                required
                value={municipio}
                onChange={(e) => setMunicipio(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="reg-uf">
                UF *
              </label>
              <input
                id="reg-uf"
                name="uf"
                type="text"
                required
                maxLength={2}
                value={uf}
                onChange={(e) => setUf(e.target.value.toUpperCase())}
              />
            </div>
          </div>

          {perfil === 'CANDIDATO' ? (
            <div className="grid g2">
              <div className="form-group">
                <label className="form-label" htmlFor="reg-obj">
                  Objetivo da aprendizagem
                </label>
                <select
                  id="reg-obj"
                  name="objetivo"
                  value={objetivo}
                  onChange={(e) => setObjetivo(e.target.value)}
                >
                  <option value="PRIMEIRA_HABILITACAO">Primeira habilitação</option>
                  <option value="REFORCO_EXAME_PRATICO">Reforço para exame prático</option>
                  <option value="APRIMORAMENTO_RETOMADA">Aprimoramento ou retomada da direção</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="reg-cat">
                  Categoria pretendida
                </label>
                <select
                  id="reg-cat"
                  name="categoria"
                  value={categoria}
                  onChange={(e) => setCategoria(e.target.value)}
                >
                  <option value="B">Categoria B (Automóvel)</option>
                  <option value="A">Categoria A (Motocicleta)</option>
                  <option value="AB">Categoria AB</option>
                  <option value="C">Categoria C</option>
                  <option value="D">Categoria D</option>
                  <option value="E">Categoria E</option>
                </select>
              </div>
            </div>
          ) : (
            <div className="stack">
              <div className="note">
                RN01: Todo instrutor inicia em situação <strong>PENDENTE</strong> e somente aparece
                na busca ou recebe agendamentos após validação administrativa da plataforma.
              </div>
              <div className="grid g2">
                <div className="form-group">
                  <label className="form-label" htmlFor="reg-preco">
                    Preço por hora (R$)
                  </label>
                  <input
                    id="reg-preco"
                    type="number"
                    min={20}
                    max={1000}
                    step="1"
                    value={precoHora}
                    onChange={(e) => setPrecoHora(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="reg-regiao">
                    Região de atuação
                  </label>
                  <input
                    id="reg-regiao"
                    type="text"
                    placeholder="Ex.: Centro e bairros próximos"
                    value={regiaoAtuacao}
                    onChange={(e) => setRegiaoAtuacao(e.target.value)}
                  />
                </div>
              </div>
              <div className="grid g2">
                <div className="form-group">
                  <label className="form-label" htmlFor="reg-auth-num">
                    Autorização profissional (demo)
                  </label>
                  <input
                    id="reg-auth-num"
                    type="text"
                    placeholder="Ex.: DEMO-PB-2026-010"
                    value={autorizacaoNumero}
                    onChange={(e) => setAutorizacaoNumero(e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="reg-auth-val">
                    Validade da autorização
                  </label>
                  <input
                    id="reg-auth-val"
                    type="date"
                    value={autorizacaoValidade}
                    onChange={(e) => setAutorizacaoValidade(e.target.value)}
                  />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="reg-bio">
                  Apresentação profissional
                </label>
                <textarea
                  id="reg-bio"
                  placeholder="Descreva sua experiência e metodologia de ensino..."
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                />
              </div>
            </div>
          )}

          <div className="grid g2">
            <div className="form-group">
              <label className="form-label" htmlFor="reg-senha">
                Senha * (mín. 8 caracteres)
              </label>
              <input
                id="reg-senha"
                name="senha"
                type="password"
                required
                minLength={8}
                autoComplete="new-password"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="reg-conf">
                Confirmar senha *
              </label>
              <input
                id="reg-conf"
                name="confirmarSenha"
                type="password"
                required
                minLength={8}
                autoComplete="new-password"
                value={confirmarSenha}
                onChange={(e) => setConfirmarSenha(e.target.value)}
              />
            </div>
          </div>

          <label className="row" style={{ cursor: 'pointer', alignItems: 'flex-start' }}>
            <input
              type="checkbox"
              checked={aceitaTermos}
              onChange={(e) => setAceitaTermos(e.target.checked)}
              style={{ marginTop: 3 }}
            />
            <span style={{ fontSize: 12.5 }}>
              Li e concordo com os <Link to="/termos">Termos de Uso e Aviso de Privacidade</Link>{' '}
              do protótipo acadêmico AutoConecta (UEPB).
            </span>
          </label>

          <button type="submit" className="btn btn-block" disabled={submitting}>
            {submitting ? 'Criando conta...' : 'Criar conta'}
          </button>
        </form>
      </div>
    </div>
  );
}
