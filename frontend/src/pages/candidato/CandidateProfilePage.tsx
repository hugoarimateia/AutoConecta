import React, { useState } from 'react';
import { AppShell } from '../../components/AppShell';
import { useAuth } from '../../contexts/AuthContext';
import { authService } from '../../services/auth.service';
import { ApiError } from '../../services/api';
import { ErrorBanner, SuccessBanner } from '../../components/Feedback';

export function CandidateProfilePage() {
  const { user, refreshUser } = useAuth();

  const [nome, setNome] = useState(user?.nome || '');
  const [telefone, setTelefone] = useState(user?.telefone || '');
  const [municipio, setMunicipio] = useState(user?.municipio || '');
  const [uf, setUf] = useState(user?.uf || 'PB');
  const [objetivo, setObjetivo] = useState<string>(user?.objetivo || 'PRIMEIRA_HABILITACAO');
  const [categoria, setCategoria] = useState<string>(user?.categoria || 'B');

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setSuccess(null);
    try {
      await authService.updateMyProfile({
        nome,
        telefone,
        municipio,
        uf: uf.toUpperCase(),
        objetivo,
        categoria,
      });
      await refreshUser();
      setSuccess('Dados cadastrais atualizados com sucesso!');
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Erro ao salvar perfil.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <AppShell sectionTitle="Meu perfil">
      <div className="stack" style={{ maxWidth: 680 }}>
        <div>
          <h1>Meu perfil</h1>
          <p className="muted" style={{ marginTop: 4 }}>
            Mantenha seus dados de contato e objetivo de aprendizagem atualizados (US01).
          </p>
        </div>

        <ErrorBanner message={error} />
        <SuccessBanner message={success} />

        <form onSubmit={handleSubmit} className="panel stack">
          <div className="form-group">
            <label className="form-label" htmlFor="cp-email">
              E-mail (identificação da conta)
            </label>
            <input id="cp-email" type="email" value={user?.email || ''} disabled />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="cp-nome">
              Nome completo
            </label>
            <input
              id="cp-nome"
              type="text"
              required
              minLength={3}
              value={nome}
              onChange={(e) => setNome(e.target.value)}
            />
          </div>

          <div className="grid g3">
            <div className="form-group">
              <label className="form-label" htmlFor="cp-tel">
                Telefone
              </label>
              <input
                id="cp-tel"
                type="tel"
                required
                value={telefone}
                onChange={(e) => setTelefone(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="cp-mun">
                Município
              </label>
              <input
                id="cp-mun"
                type="text"
                required
                value={municipio}
                onChange={(e) => setMunicipio(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="cp-uf">
                UF
              </label>
              <input
                id="cp-uf"
                type="text"
                required
                maxLength={2}
                value={uf}
                onChange={(e) => setUf(e.target.value.toUpperCase())}
              />
            </div>
          </div>

          <div className="grid g2">
            <div className="form-group">
              <label className="form-label" htmlFor="cp-obj">
                Objetivo da aprendizagem
              </label>
              <select
                id="cp-obj"
                value={objetivo}
                onChange={(e) => setObjetivo(e.target.value)}
              >
                <option value="PRIMEIRA_HABILITACAO">Primeira habilitação</option>
                <option value="REFORCO_EXAME_PRATICO">Reforço para exame prático</option>
                <option value="APRIMORAMENTO_RETOMADA">Aprimoramento ou retomada da direção</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="cp-cat">
                Categoria pretendida
              </label>
              <select
                id="cp-cat"
                value={categoria}
                onChange={(e) => setCategoria(e.target.value)}
              >
                <option value="B">B</option>
                <option value="A">A</option>
                <option value="AB">AB</option>
                <option value="C">C</option>
                <option value="D">D</option>
                <option value="E">E</option>
              </select>
            </div>
          </div>

          <div>
            <button type="submit" className="btn" disabled={saving}>
              {saving ? 'Salvando...' : 'Salvar alterações'}
            </button>
          </div>
        </form>
      </div>
    </AppShell>
  );
}
