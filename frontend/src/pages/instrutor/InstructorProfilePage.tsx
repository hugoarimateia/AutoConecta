import React, { useState } from 'react';
import { AppShell } from '../../components/AppShell';
import { ErrorBanner, SuccessBanner } from '../../components/Feedback';
import { Button, Card, FormField, Input, ThemeSwitcher } from '../../components/ui';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';
import { ApiError } from '../../services/api';
import { authService } from '../../services/auth.service';
import { instructorService } from '../../services/instructor.service';

export function InstructorProfilePage() {
  const { user, refreshUser } = useAuth();
  const { pushToast } = useToast();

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
      pushToast('Perfil profissional salvo.', 'success');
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
            Edite seus dados de contato, preferência visual, valor por hora e apresentação pública
            (US08).
          </p>
        </div>

        <ErrorBanner message={error} />
        <SuccessBanner message={success} />

        <Card className="row between">
          <div>
            <h2>Aparência da interface</h2>
            <small>Escolha entre acompanhar o sistema, tema claro ou tema escuro.</small>
          </div>
          <ThemeSwitcher mode="full" />
        </Card>

        <Card>
          <form onSubmit={handleSubmit} className="stack">
            <div className="grid g2">
              <FormField id="ip-nome" label="Nome completo" required>
                <Input
                  id="ip-nome"
                  type="text"
                  required
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                />
              </FormField>

              <FormField id="ip-tel" label="Telefone" required>
                <Input
                  id="ip-tel"
                  type="tel"
                  required
                  value={telefone}
                  onChange={(e) => setTelefone(e.target.value)}
                />
              </FormField>
            </div>

            <div className="grid g3">
              <FormField id="ip-mun" label="Município" required>
                <Input
                  id="ip-mun"
                  type="text"
                  required
                  value={municipio}
                  onChange={(e) => setMunicipio(e.target.value)}
                />
              </FormField>

              <FormField id="ip-uf" label="UF" required>
                <Input
                  id="ip-uf"
                  type="text"
                  required
                  maxLength={2}
                  value={uf}
                  onChange={(e) => setUf(e.target.value.toUpperCase())}
                />
              </FormField>

              <FormField id="ip-preco" label="Preço por hora (R$)" required>
                <Input
                  id="ip-preco"
                  type="number"
                  required
                  min={20}
                  max={1000}
                  step="1"
                  value={precoHora}
                  onChange={(e) => setPrecoHora(e.target.value)}
                />
              </FormField>
            </div>

            <FormField id="ip-reg" label="Região de atuação" required>
              <Input
                id="ip-reg"
                type="text"
                required
                value={regiaoAtuacao}
                onChange={(e) => setRegiaoAtuacao(e.target.value)}
              />
            </FormField>

            <FormField id="ip-bio" label="Apresentação profissional">
              <textarea id="ip-bio" value={bio} onChange={(e) => setBio(e.target.value)} />
            </FormField>

            <div>
              <Button type="submit" loading={saving}>
                {saving ? 'Salvando...' : 'Salvar alterações'}
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </AppShell>
  );
}
