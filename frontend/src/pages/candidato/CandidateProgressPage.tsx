import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AppShell } from '../../components/AppShell';
import { EmptyState, ErrorState } from '../../components/Feedback';
import { CalendarIcon, DocumentIcon, StarIcon } from '../../components/Icons';
import { StatusBadge } from '../../components/StatusBadge';
import { Avatar, Badge, Card, DashboardStat, ProgressSkeleton } from '../../components/ui';
import { bookingService } from '../../services/booking.service';
import { Booking, LessonLog } from '../../types';
import { formatDateTime, LABELS_SERVICO } from '../../utils/format';

export function CandidateProgressPage() {
  const [logs, setLogs] = useState<LessonLog[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<unknown | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [logsRes, bookRes] = await Promise.all([
        bookingService.listLessonLogs(),
        bookingService.list(),
      ]);
      setLogs(logsRes.registros);
      setBookings(bookRes.agendamentos);
      if (logsRes.registros.length > 0) {
        setSelectedId(logsRes.registros[0].id);
      }
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const totalMinutes = logs.reduce((acc, l) => acc + Number(l.duracao_minutos || 0), 0);
  const nextConfirmed = bookings.find((b) => b.status === 'CONFIRMADO');
  const selected = logs.find((l) => l.id === selectedId) || logs[0] || null;

  return (
    <AppShell sectionTitle="Meu progresso">
      <div className="stack">
        <div className="row between">
          <div>
            <h1>Meu progresso</h1>
            <p className="muted" style={{ marginTop: 4 }}>
              Acompanhe aulas concluídas, exercícios praticados e pontos de melhoria.
            </p>
          </div>
          <Link to="/candidato/buscar" className="btn">
            Buscar instrutores
          </Link>
        </div>

        {error ? (
          <ErrorState error={error} onRetry={load} retrying={loading} />
        ) : loading ? (
          <ProgressSkeleton statusText="Carregando relatórios de aula..." />
        ) : (
          <>
            <div className="grid g3">
              <DashboardStat
                label="Aulas concluídas"
                value={logs.length}
                hint="Relatórios internos registrados"
                icon={<DocumentIcon />}
                accent
              />
              <DashboardStat
                label="Tempo de prática"
                value={`${(totalMinutes / 60).toFixed(1)}h`}
                hint={`${totalMinutes} minutos acumulados`}
                icon={<CalendarIcon />}
              />
              <DashboardStat
                label="Próxima aula"
                value={nextConfirmed ? formatDateTime(nextConfirmed.data_hora) : 'Sem aula marcada'}
                hint={nextConfirmed ? nextConfirmed.instrutor_nome : 'Agende sua próxima prática'}
                icon={<StarIcon />}
              />
            </div>

            {logs.length === 0 ? (
              <EmptyState
                icon={<DocumentIcon />}
                title="Nenhum relatório de aula concluída ainda"
                description="Quando seu instrutor concluir uma aula prática, o relatório aparecerá aqui."
                action={
                  <Link to="/candidato/buscar" className="btn btn-outline btn-sm">
                    Buscar instrutores
                  </Link>
                }
              />
            ) : (
              <div className="grid g-asym">
                <Card className="stack-sm">
                  <h2>Histórico de aulas</h2>
                  <small>Selecione uma aula para consultar o relatório completo.</small>
                  <div className="line" />
                  <div className="stack-sm">
                    {logs.map((log) => {
                      const active = selected?.id === log.id;
                      return (
                        <button
                          key={log.id}
                          type="button"
                          onClick={() => setSelectedId(log.id)}
                          className="ac-card interactive row between"
                          style={{
                            cursor: 'pointer',
                            textAlign: 'left',
                            width: '100%',
                            borderColor: active ? 'var(--accent)' : undefined,
                            background: active ? 'var(--accent-soft-bg)' : undefined,
                          }}
                        >
                          <div className="row">
                            <Avatar name={log.instrutor_nome} />
                            <div>
                              <strong>{LABELS_SERVICO[log.tipo_servico] || log.tipo_servico}</strong>
                              <br />
                              <small>
                                {log.instrutor_nome} · {log.duracao_minutos} min ·{' '}
                                {formatDateTime(log.hora_inicio_real)}
                              </small>
                            </div>
                          </div>
                          <StatusBadge status={log.agendamento_status} />
                        </button>
                      );
                    })}
                  </div>
                </Card>

                {selected && (
                  <Card elevated className="stack">
                    <div className="eyebrow yellow">
                      Relatório interno · Aula #{selected.agendamento_id}
                    </div>
                    <h2>{LABELS_SERVICO[selected.tipo_servico] || selected.tipo_servico}</h2>
                    <small>
                      Instrutor {selected.instrutor_nome} · Início real:{' '}
                      {formatDateTime(selected.hora_inicio_real)} · Fim real:{' '}
                      {formatDateTime(selected.hora_fim_real)}
                    </small>
                    <div className="line" />
                    <div>
                      <h3>Exercícios realizados</h3>
                      <p className="muted" style={{ marginTop: 6 }}>
                        {selected.exercicios || 'Não informado.'}
                      </p>
                    </div>
                    <div>
                      <h3>Pontos de melhoria</h3>
                      <p className="muted" style={{ marginTop: 6 }}>
                        {selected.pontos_melhoria || 'Não informado.'}
                      </p>
                    </div>
                    {selected.observacoes && (
                      <div>
                        <h3>Observações</h3>
                        <p className="muted" style={{ marginTop: 6 }}>
                          {selected.observacoes}
                        </p>
                      </div>
                    )}
                    <div className="note">
                      RN07: Este relatório possui finalidade pedagógica interna na plataforma
                      AutoConecta e não substitui registros oficiais exigidos pelos órgãos de
                      trânsito.
                    </div>
                    {!selected.avaliacao_id && selected.agendamento_status === 'CONCLUIDO' ? (
                      <Link
                        to={`/candidato/avaliacoes?agendamento=${selected.agendamento_id}`}
                        className="btn"
                      >
                        Avaliar instrutor
                      </Link>
                    ) : selected.avaliacao_nota ? (
                      <Badge tone="success">
                        Aula avaliada: {selected.avaliacao_nota},0 / 5
                      </Badge>
                    ) : null}
                  </Card>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </AppShell>
  );
}
