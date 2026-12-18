import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AppShell } from '../../components/AppShell';
import { EmptyState, ErrorBanner, ErrorState, RefreshingBar } from '../../components/Feedback';
import { CalendarIcon } from '../../components/Icons';
import { AvailabilitySkeleton, Button, Card, FormField, Input, Select } from '../../components/ui';
import { useToast } from '../../contexts/ToastContext';
import { ApiError } from '../../services/api';
import { instructorService } from '../../services/instructor.service';
import { Availability } from '../../types';
import { DIAS_SEMANA } from '../../utils/format';

export function InstructorAvailabilityPage() {
  const { pushToast } = useToast();
  const [items, setItems] = useState<Availability[]>([]);
  const [diaSemana, setDiaSemana] = useState('1');
  const [horaInicio, setHoraInicio] = useState('08:00');
  const [horaFim, setHoraFim] = useState('12:00');
  const [regiao, setRegiao] = useState('');

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loadError, setLoadError] = useState<unknown | null>(null);
  const [error, setError] = useState<string | null>(null);
  const hasLoadedRef = useRef(false);

  const load = useCallback(async () => {
    if (hasLoadedRef.current) setRefreshing(true);
    else setLoading(true);
    try {
      const res = await instructorService.listAvailabilities();
      hasLoadedRef.current = true;
      setItems(res.disponibilidades);
      setLoadError(null);
    } catch (err) {
      setLoadError(err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      await instructorService.createAvailability({
        dia_semana: Number(diaSemana),
        hora_inicio: horaInicio,
        hora_fim: horaFim,
        regiao_atendimento: regiao.trim() || undefined,
      });
      pushToast('Disponibilidade salva.', 'success');
      setRegiao('');
      await load();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Erro ao criar disponibilidade.');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: number) {
    setError(null);
    try {
      await instructorService.deleteAvailability(id);
      pushToast('Janela removida.', 'info');
      await load();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Erro ao remover disponibilidade.');
    }
  }

  return (
    <AppShell sectionTitle="Disponibilidade">
      <div className="stack">
        <div>
          <h1>Minha disponibilidade</h1>
          <p className="muted" style={{ marginTop: 4 }}>
            Defina os dias e intervalos disponíveis para receber alunos. Alterações que invalidem
            aulas confirmadas são bloqueadas automaticamente (US10).
          </p>
        </div>

        {refreshing && <RefreshingBar message="Atualizando horários..." />}

        <ErrorBanner message={error} />

        <div className="grid g-asym">
          <Card className="stack">
            <h2>Horários configurados ({items.length})</h2>
            {loadError && !hasLoadedRef.current ? (
              <ErrorState error={loadError} onRetry={load} retrying={refreshing} />
            ) : loading ? (
              <AvailabilitySkeleton statusText="Carregando horários..." />
            ) : items.length === 0 ? (
              <EmptyState
                icon={<CalendarIcon />}
                compact
                title="Nenhuma disponibilidade cadastrada"
                description="Adicione pelo menos uma janela semanal no formulário ao lado."
              />
            ) : (
              <div className="table-wrapper" tabIndex={0} role="region" aria-label="Horários configurados">
                <table className="table responsive-stack">
                  <thead>
                    <tr>
                      <th scope="col">Dia da semana</th>
                      <th scope="col">Horário</th>
                      <th scope="col">Região</th>
                      <th scope="col">Ação</th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.map((item) => (
                      <tr key={item.id}>
                        <td data-label="Dia da semana">
                          <strong>{DIAS_SEMANA[item.dia_semana]}</strong>
                        </td>
                        <td data-label="Horário" className="number">
                          {item.hora_inicio} – {item.hora_fim}
                        </td>
                        <td data-label="Região">{item.regiao_atendimento || 'Região padrão'}</td>
                        <td data-label="Ação">
                          <Button
                            variant="danger"
                            size="sm"
                            onClick={() => handleDelete(item.id)}
                          >
                            Remover
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Card>

          <Card style={{ alignSelf: 'start' }}>
            <form onSubmit={handleCreate} className="stack">
              <h2>Adicionar intervalo</h2>
              <FormField id="disp-dia" label="Dia da semana">
                <Select
                  id="disp-dia"
                  value={diaSemana}
                  onChange={(e) => setDiaSemana(e.target.value)}
                >
                  {DIAS_SEMANA.map((label, idx) => (
                    <option key={label} value={String(idx)}>
                      {label}
                    </option>
                  ))}
                </Select>
              </FormField>

              <div className="grid g2">
                <FormField id="disp-ini" label="Hora inicial" required>
                  <Input
                    id="disp-ini"
                    type="time"
                    required
                    value={horaInicio}
                    onChange={(e) => setHoraInicio(e.target.value)}
                  />
                </FormField>

                <FormField id="disp-fim" label="Hora final" required>
                  <Input
                    id="disp-fim"
                    type="time"
                    required
                    value={horaFim}
                    onChange={(e) => setHoraFim(e.target.value)}
                  />
                </FormField>
              </div>

              <FormField id="disp-reg" label="Região de atendimento (opcional)">
                <Input
                  id="disp-reg"
                  type="text"
                  placeholder="Ex.: Centro e zona sul"
                  value={regiao}
                  onChange={(e) => setRegiao(e.target.value)}
                />
              </FormField>

              <Button type="submit" loading={saving}>
                {saving ? 'Salvando...' : 'Salvar disponibilidade'}
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
