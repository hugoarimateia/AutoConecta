import React, { useState } from 'react';
import { AppShell } from '../../components/AppShell';
import { ErrorBanner, SuccessBanner } from '../../components/Feedback';
import { Button, Card, FormField, Input, Select, ThemeSwitcher } from '../../components/ui';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';
import { ApiError } from '../../services/api';
import { authService } from '../../services/auth.service';

export function CandidateProfilePage() {
  const { user, refreshUser } = useAuth();
  const { pushToast } = useToast();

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
      pushToast('Perfil atualizado!', 'success');
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Erro ao salvar perfil.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <AppShell sectionTitle="Meu perfil">
      <div className="stack" style={{ maxWidth: 720 }}>
        <div>
          <h1>Meu perfil</h1>
          <p className="muted" style={{ marginTop: 4 }}>
            Mantenha seus dados de contato, preferência visual e objetivo atualizados (US01).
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
            <FormField id="cp-email" label="E-mail (identificação da conta)">
              <Input id="cp-email" type="email" value={user?.email || ''} disabled />
            </FormField>

            <FormField id="cp-nome" label="Nome completo" required>
              <Input
                id="cp-nome"
                type="text"
                required
                minLength={3}
                value={nome}
                onChange={(e) => setNome(e.target.value)}
              />
            </FormField>

            <div className="grid g3">
              <FormField id="cp-tel" label="Telefone" required>
                <Input
                  id="cp-tel"
                  type="tel"
                  required
                  value={telefone}
                  onChange={(e) => setTelefone(e.target.value)}
                />
              </FormField>

              <FormField id="cp-mun" label="Município" required>
                <Input
                  id="cp-mun"
                  type="text"
                  required
                  value={municipio}
                  onChange={(e) => setMunicipio(e.target.value)}
                />
              </FormField>

              <FormField id="cp-uf" label="UF" required>
                <Input
                  id="cp-uf"
                  type="text"
                  required
                  maxLength={2}
                  value={uf}
                  onChange={(e) => setUf(e.target.value.toUpperCase())}
                />
              </FormField>
            </div>

            <div className="grid g2">
              <FormField id="cp-obj" label="Objetivo da aprendizagem">
                <Select
                  id="cp-obj"
                  value={objetivo}
                  onChange={(e) => setObjetivo(e.target.value)}
                >
                  <option value="PRIMEIRA_HABILITACAO">Primeira habilitação</option>
                  <option value="REFORCO_EXAME_PRATICO">Reforço para exame prático</option>
                  <option value="APRIMORAMENTO_RETOMADA">Aprimoramento ou retomada da direção</option>
                </Select>
              </FormField>

              <FormField id="cp-cat" label="Categoria pretendida">
                <Select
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
                </Select>
              </FormField>
            </div>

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
