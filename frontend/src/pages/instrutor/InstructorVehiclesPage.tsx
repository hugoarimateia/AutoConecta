import React, { useCallback, useEffect, useState } from 'react';
import { AppShell } from '../../components/AppShell';
import { EmptyState, ErrorBanner, LoadingState, SuccessBanner } from '../../components/Feedback';
import { Button, Card, FormField, Input, Select, Switch } from '../../components/ui';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';
import { ApiError } from '../../services/api';
import { instructorService } from '../../services/instructor.service';
import { Vehicle } from '../../types';

export function InstructorVehiclesPage() {
  const { user, refreshUser } = useAuth();
  const { pushToast } = useToast();
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [modelo, setModelo] = useState('');
  const [ano, setAno] = useState('2023');
  const [placa, setPlaca] = useState('');
  const [cambio, setCambio] = useState<'MANUAL' | 'AUTOMATICO'>('MANUAL');
  const [documentoInfo, setDocumentoInfo] = useState('');

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await instructorService.listVehicles();
      setVehicles(res.veiculos);
      setError(null);
    } catch {
      setError('Erro ao carregar veículos.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setSuccess(null);
    try {
      await instructorService.createVehicle({
        modelo: modelo.trim(),
        ano: Number(ano),
        placa: placa.trim().toUpperCase(),
        cambio,
        documento_info: documentoInfo.trim() || undefined,
      });
      setModelo('');
      setPlaca('');
      setDocumentoInfo('');
      setSuccess('Veículo cadastrado com sucesso!');
      pushToast('Veículo adicionado!', 'success');
      await load();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Erro ao cadastrar veículo.');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: number) {
    setError(null);
    setSuccess(null);
    try {
      await instructorService.deleteVehicle(id);
      setSuccess('Veículo removido.');
      pushToast('Veículo removido.', 'info');
      await load();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Erro ao remover veículo.');
    }
  }

  async function handleToggleNoVehicle() {
    setError(null);
    try {
      await instructorService.updateMyProfessionalProfile({
        atende_sem_veiculo: !Boolean(user?.atende_sem_veiculo),
      });
      await refreshUser();
      setSuccess('Preferência de atendimento sem veículo próprio atualizada.');
      pushToast('Preferência atualizada.', 'success');
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Erro ao atualizar preferência.');
    }
  }

  return (
    <AppShell sectionTitle="Meus veículos">
      <div className="stack">
        <div className="row between">
          <div>
            <h1>Meus veículos</h1>
            <p className="muted" style={{ marginTop: 4 }}>
              Gerencie os veículos utilizados nas aulas práticas (US09).
            </p>
          </div>
          <Card style={{ padding: '8px 14px' }}>
            <Switch
              checked={Boolean(user?.atende_sem_veiculo)}
              onChange={handleToggleNoVehicle}
              label="Também atendo no veículo do aluno"
            />
          </Card>
        </div>

        <ErrorBanner message={error} />
        <SuccessBanner message={success} />

        <div className="grid g-asym">
          <Card className="stack">
            <h2>Veículos cadastrados ({vehicles.length})</h2>
            {loading ? (
              <LoadingState message="Carregando veículos..." />
            ) : vehicles.length === 0 ? (
              <EmptyState
                title="Nenhum veículo cadastrado"
                description="Cadastre seu veículo ao lado ou habilite o atendimento no veículo do aluno."
              />
            ) : (
              <div className="stack-sm">
                {vehicles.map((v) => (
                  <Card key={v.id} elevated className="row between">
                    <div>
                      <strong>
                        {v.modelo} ({v.ano})
                      </strong>
                      <br />
                      <small>
                        Placa: {v.placa} · Câmbio: {v.cambio}
                      </small>
                      {v.documento_info && (
                        <>
                          <br />
                          <small className="green">{v.documento_info}</small>
                        </>
                      )}
                    </div>
                    <Button variant="danger" size="sm" onClick={() => handleDelete(v.id)}>
                      Remover
                    </Button>
                  </Card>
                ))}
              </div>
            )}
          </Card>

          <Card style={{ alignSelf: 'start' }}>
            <form onSubmit={handleCreate} className="stack">
              <h2>Cadastrar veículo</h2>
              <FormField id="veh-mod" label="Modelo" required>
                <Input
                  id="veh-mod"
                  type="text"
                  required
                  placeholder="Ex.: Fiat Argo 1.0"
                  value={modelo}
                  onChange={(e) => setModelo(e.target.value)}
                />
              </FormField>

              <div className="grid g2">
                <FormField id="veh-ano" label="Ano" required>
                  <Input
                    id="veh-ano"
                    type="number"
                    required
                    min={1995}
                    max={2027}
                    value={ano}
                    onChange={(e) => setAno(e.target.value)}
                  />
                </FormField>

                <FormField id="veh-placa" label="Placa (Mercosul ou antiga)" required>
                  <Input
                    id="veh-placa"
                    type="text"
                    required
                    placeholder="ABC1D23"
                    value={placa}
                    onChange={(e) => setPlaca(e.target.value.toUpperCase())}
                  />
                </FormField>
              </div>

              <FormField id="veh-cambio" label="Câmbio" required>
                <Select
                  id="veh-cambio"
                  value={cambio}
                  onChange={(e) => setCambio(e.target.value as 'MANUAL' | 'AUTOMATICO')}
                >
                  <option value="MANUAL">Manual</option>
                  <option value="AUTOMATICO">Automático</option>
                </Select>
              </FormField>

              <FormField id="veh-doc" label="Informações documentais (opcional)">
                <Input
                  id="veh-doc"
                  type="text"
                  placeholder="Ex.: CRLV 2026 regular, duplo comando"
                  value={documentoInfo}
                  onChange={(e) => setDocumentoInfo(e.target.value)}
                />
              </FormField>

              <Button type="submit" loading={saving}>
                {saving ? 'Cadastrando...' : 'Adicionar veículo'}
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
