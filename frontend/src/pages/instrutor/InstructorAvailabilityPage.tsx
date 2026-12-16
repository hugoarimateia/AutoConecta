import React, { useCallback, useEffect, useState } from 'react';
import { AppShell } from '../../components/AppShell';
import { instructorService } from '../../services/instructor.service';
import { Availability } from '../../types';
import { ApiError } from '../../services/api';
import { DIAS_SEMANA } from '../../utils/format';
import { EmptyState, ErrorBanner, LoadingState, SuccessBanner } from '../../components/Feedback';

export function InstructorAvailabilityPage() {
  const [items, setItems] = useState<Availability[]>([]);
  const [diaSemana, setDiaSemana] = useState('1');
  const [horaInicio, setHoraInicio] = useState('08:00');
  const [horaFim, setHoraFim] = useState('12:00');
  const [regiao, setRegiao] = useState('');

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await instructorService.listAvailabilities();
      setItems(res.disponibilidades);
      setError(null);
    } catch {
      setError('Erro ao carregar horários configurados.');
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
      await instructorService.createAvailability({
        dia_semana: Number(diaSemana),
        hora_inicio: horaInicio,
        hora_fim: horaFim,
        regiao_atendimento: regiao.trim() || undefined,
      });
      setSuccess('Janela de disponibilidade adicionada!');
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
    setSuccess(null);
    try {
      await instructorService.deleteAvailability(id);
      setSuccess('Janela removida com sucesso.');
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

        <ErrorBanner message={error} />
        <SuccessBanner message={success} />

        <div className="grid g-asym">
          <div className="panel stack">
            <h2>Horários configurados ({items.length})</h2>
            {loading ? (
              <LoadingState message="Carregando horários..." />
            ) : items.length === 0 ? (
              <EmptyState
                title="Nenhuma disponibilidade cadastrada"
                description="Adicione pelo menos uma janela semanal no formulário ao lado."
              />
            ) : (
              <div className="table-wrapper" tabIndex={0}>
                <table className="table">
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
                        <td>
                          <strong>{DIAS_SEMANA[item.dia_semana]}</strong>
                        </td>
                        <td className="number">
                          {item.hora_inicio} – {item.hora_fim}
                        </td>
                        <td>{item.regiao_atendimento || 'Região padrão'}</td>
                        <td>
                          <button
                            type="button"
                            className="btn btn-danger btn-sm"
                            onClick={() => handleDelete(item.id)}
                          >
                            Remover
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <form onSubmit={handleCreate} className="panel stack" style={{ alignSelf: 'start' }}>
            <h2>Adicionar intervalo</h2>
            <div className="form-group">
              <label className="form-label" htmlFor="disp-dia">
                Dia da semana
              </label>
              <select
                id="disp-dia"
                value={diaSemana}
                onChange={(e) => setDiaSemana(e.target.value)}
              >
                {DIAS_SEMANA.map((label, idx) => (
                  <option key={label} value={String(idx)}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid g2">
              <div className="form-group">
                <label className="form-label" htmlFor="disp-ini">
                  Hora inicial
                </label>
                <input
                  id="disp-ini"
                  type="time"
                  required
                  value={horaInicio}
                  onChange={(e) => setHoraInicio(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="disp-fim">
                  Hora final
                </label>
                <input
                  id="disp-fim"
                  type="time"
                  required
                  value={horaFim}
                  onChange={(e) => setHoraFim(e.target.value)}
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="disp-reg">
                Região de atendimento (opcional)
              </label>
              <input
                id="disp-reg"
                type="text"
                placeholder="Ex.: Centro e zona sul"
                value={regiao}
                onChange={(e) => setRegiao(e.target.value)}
              />
            </div>

            <button type="submit" className="btn" disabled={saving}>
              {saving ? 'Salvando...' : 'Salvar disponibilidade'}
            </button>
          </form>
        </div>
      </div>
    </AppShell>
  );
}
