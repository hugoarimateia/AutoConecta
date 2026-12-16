import React, { useState } from 'react';
import { AppShell } from '../../components/AppShell';
import { useAuth } from '../../contexts/AuthContext';
import { authService } from '../../services/auth.service';
import { instructorService } from '../../services/instructor.service';
import { ApiError } from '../../services/api';
import { ErrorBanner, SuccessBanner } from '../../components/Feedback';

export function InstructorProfilePage() {
  const { user, refreshUser } = useAuth();

  const [nome, setNome] = useState(user?.nome || '');
  const [telefone, setTelefone] = useState(user?.telefone || '');
  const [municipio, setMunicipio] = useState(user?.municipio || '');
  const [uf, setUf] = useState(user?.uf || 'PB');
  const [precoHora, setPrecoHora] = useState(String(user?.preco_hora || 80));
  const [regiaoAtuacao, setRegiaoAtuacao] = useState(user?.regiao_atuacao || '');
  const [bio, setBio] = useState(user?.bio || '');

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setSuccess(null);
    try {
      await Promise.all([
        authService.updateMyProfile({ nome, telefone, municipio, uf: uf.toUpperCase() }),
        instructorService.updateMyProfessionalProfile({
          preco_hora: Number(precoHora),
          regiao_atuacao: regiaoAtuacao,
          bio,
        }),
      ]);
      await refreshUser();
      setSuccess('Perfil profissional atualizado com sucesso!');
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Erro ao atualizar perfil.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <AppShell sectionTitle="Configurações de perfil">
      <div className="stack" style={{ maxWidth: 720 }}>
        <div>
          <h1>Configurações do instrutor</h1>
          <p className="muted" style={{ marginTop: 4 }}>
            Edite seus dados de contato, valor por hora, região de atuação e apresentação pública
            (US08).
          </p>
        </div>

        <ErrorBanner message={error} />
        <SuccessBanner message={success} />

        <form onSubmit={handleSubmit} className="panel stack">
          <div className="grid g2">
            <div className="form-group">
              <label className="form-label" htmlFor="ip-nome">
                Nome completo
              </label>
              <input
                id="ip-nome"
                type="text"
                required
                value={nome}
                onChange={(e) => setNome(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="ip-tel">
                Telefone
              </label>
              <input
                id="ip-tel"
                type="tel"
                required
                value={telefone}
                onChange={(e) => setTelefone(e.target.value)}
              />
            </div>
          </div>

          <div className="grid g3">
            <div className="form-group">
              <label className="form-label" htmlFor="ip-mun">
                Município
              </label>
              <input
                id="ip-mun"
                type="text"
                required
                value={municipio}
                onChange={(e) => setMunicipio(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="ip-uf">
                UF
              </label>
              <input
                id="ip-uf"
                type="text"
                required
                maxLength={2}
                value={uf}
                onChange={(e) => setUf(e.target.value.toUpperCase())}
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="ip-preco">
                Preço por hora (R$)
              </label>
              <input
                id="ip-preco"
                type="number"
                required
                min={20}
                max={1000}
                step="1"
                value={precoHora}
                onChange={(e) => setPrecoHora(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="ip-reg">
              Região de atuação
            </label>
            <input
              id="ip-reg"
              type="text"
              required
              value={regiaoAtuacao}
              onChange={(e) => setRegiaoAtuacao(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="ip-bio">
              Apresentação profissional
            </label>
            <textarea
              id="ip-bio"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
            />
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
