import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AppShell } from '../../components/AppShell';
import { bookingService } from '../../services/booking.service';
import { Booking, LessonLog } from '../../types';
import { formatDateTime, getInitials, LABELS_SERVICO } from '../../utils/format';
import { StatusBadge } from '../../components/StatusBadge';
import { EmptyState, ErrorBanner, LoadingState } from '../../components/Feedback';

export function CandidateProgressPage() {
  const [logs, setLogs] = useState<LessonLog[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      setLoading(true);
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
      } catch {
        setError('Erro ao carregar histórico de progresso.');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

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

        <ErrorBanner message={error} />

        {loading ? (
          <LoadingState message="Carregando relatórios de aula..." />
        ) : (
          <>
            <div className="grid g3">
              <div className="panel">
                <div className="muted">Aulas concluídas</div>
                <div className="metric">{logs.length}</div>
                <small>Relatórios internos registrados</small>
              </div>
              <div className="panel">
                <div className="muted">Tempo de prática</div>
                <div className="metric">{(totalMinutes / 60).toFixed(1)}h</div>
                <small>{totalMinutes} minutos acumulados</small>
              </div>
              <div className="panel">
                <div className="muted">Próxima aula</div>
                <div className="metric" style={{ fontSize: '1.25rem' }}>
                  {nextConfirmed ? formatDateTime(nextConfirmed.data_hora) : 'Sem aula marcada'}
                </div>
                <small>{nextConfirmed ? nextConfirmed.instrutor_nome : 'Agende sua próxima prática'}</small>
              </div>
            </div>

            {logs.length === 0 ? (
              <EmptyState
                title="Nenhum relatório de aula concluída ainda"
                description="Quando seu instrutor concluir uma aula prática, o relatório aparecerá aqui."
              />
            ) : (
              <div className="grid g-asym">
                <div className="panel stack-sm">
                  <h2>Histórico de aulas</h2>
                  <small>Selecione uma aula para consultar o relatório completo.</small>
                  <div className="line" />
                  {logs.map((log) => (
                    <button
                      key={log.id}
                      type="button"
                      className="panel-compact row between"
                      onClick={() => setSelectedId(log.id)}
                      style={{
                        cursor: 'pointer',
                        textAlign: 'left',
                        color: 'inherit',
                        borderColor: selected?.id === log.id ? 'var(--accent)' : undefined,
                        background: selected?.id === log.id ? '#242219' : undefined,
                      }}
                    >
                      <div className="row">
                        <span className="avatar">{getInitials(log.instrutor_nome)}</span>
                        <div>
                          <strong>{LABELS_SERVICO[log.tipo_servico] || log.tipo_servico}</strong>
                          <br />
                          <small>
                            {log.instrutor_nome} • {log.duracao_minutos} min •{' '}
                            {formatDateTime(log.hora_inicio_real)}
                          </small>
                        </div>
                      </div>
                      <StatusBadge status={log.agendamento_status} />
                    </button>
                  ))}
                </div>

                {selected && (
                  <div className="panel stack">
                    <div className="eyebrow yellow">Relatório interno • Aula #{selected.agendamento_id}</div>
                    <h2>{LABELS_SERVICO[selected.tipo_servico] || selected.tipo_servico}</h2>
                    <small>
                      Instrutor {selected.instrutor_nome} • Início real:{' '}
                      {formatDateTime(selected.hora_inicio_real)} • Fim real:{' '}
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
                      <span className="chip ok" style={{ width: 'fit-content' }}>
                        Aula avaliada: {selected.avaliacao_nota},0 / 5
                      </span>
                    ) : null}
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </AppShell>
  );
}
