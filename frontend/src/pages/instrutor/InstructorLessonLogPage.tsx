import React, { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AppShell } from '../../components/AppShell';
import { bookingService } from '../../services/booking.service';
import { Booking, LessonLog } from '../../types';
import { ApiError } from '../../services/api';
import { formatDateTime, LABELS_SERVICO } from '../../utils/format';
import { StatusBadge } from '../../components/StatusBadge';
import { EmptyState, ErrorBanner, LoadingState, SuccessBanner } from '../../components/Feedback';

function toLocalDateTimeInput(sqlDateTime?: string | null): string {
  if (!sqlDateTime) {
    const now = new Date();
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}T${pad(now.getHours())}:${pad(now.getMinutes())}`;
  }
  return sqlDateTime.slice(0, 16).replace(' ', 'T');
}

export function InstructorLessonLogPage() {
  const [searchParams] = useSearchParams();
  const preselectedId = Number(searchParams.get('agendamento') || 0);

  const [confirmedBookings, setConfirmedBookings] = useState<Booking[]>([]);
  const [logs, setLogs] = useState<LessonLog[]>([]);
  const [selectedBookingId, setSelectedBookingId] = useState<number>(preselectedId);

  const [horaInicioReal, setHoraInicioReal] = useState('');
  const [horaFimReal, setHoraFimReal] = useState('');
  const [exercicios, setExercicios] = useState('');
  const [pontosMelhoria, setPontosMelhoria] = useState('');
  const [observacoes, setObservacoes] = useState('');

  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [bookRes, logsRes] = await Promise.all([
        bookingService.list('CONFIRMADO'),
        bookingService.listLessonLogs(),
      ]);
      setConfirmedBookings(bookRes.agendamentos);
      setLogs(logsRes.registros);

      const target =
        bookRes.agendamentos.find((b) => b.id === preselectedId) || bookRes.agendamentos[0];
      if (target) {
        setSelectedBookingId(target.id);
        setHoraInicioReal(toLocalDateTimeInput(target.hora_inicio_real || target.data_hora));
        setHoraFimReal(toLocalDateTimeInput(target.data_hora_fim));
      } else {
        setSelectedBookingId(0);
      }
      setError(null);
    } catch {
      setError('Erro ao carregar aulas para registro.');
    } finally {
      setLoading(false);
    }
  }, [preselectedId]);

  useEffect(() => {
    load();
  }, [load]);

  function handleSelectBooking(bookingId: number) {
    setSelectedBookingId(bookingId);
    const b = confirmedBookings.find((item) => item.id === bookingId);
    if (b) {
      setHoraInicioReal(toLocalDateTimeInput(b.hora_inicio_real || b.data_hora));
      setHoraFimReal(toLocalDateTimeInput(b.data_hora_fim));
    }
  }

  async function handleStartLesson() {
    if (!selectedBookingId) return;
    setBusy(true);
    setError(null);
    setSuccess(null);
    try {
      await bookingService.startLesson(
        selectedBookingId,
        horaInicioReal ? horaInicioReal.replace('T', ' ') : undefined
      );
      setSuccess(`Início da aula #${selectedBookingId} registrado!`);
      await load();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Erro ao iniciar aula.');
    } finally {
      setBusy(false);
    }
  }

  async function handleCompleteLesson(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedBookingId) return;
    setBusy(true);
    setError(null);
    setSuccess(null);
    try {
      await bookingService.completeLesson(selectedBookingId, {
        hora_inicio_real: horaInicioReal.replace('T', ' '),
        hora_fim_real: horaFimReal.replace('T', ' '),
        exercicios: exercicios.trim(),
        pontos_melhoria: pontosMelhoria.trim(),
        observacoes: observacoes.trim() || undefined,
      });
      setSuccess(
        `Aula #${selectedBookingId} concluída! O relatório já está disponível no painel de progresso do candidato.`
      );
      setExercicios('');
      setPontosMelhoria('');
      setObservacoes('');
      await load();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Erro ao concluir aula.');
    } finally {
      setBusy(false);
    }
  }

  const activeBooking = confirmedBookings.find((b) => b.id === selectedBookingId) || null;

  return (
    <AppShell sectionTitle="Registro de aulas">
      <div className="stack">
        <div>
          <h1>Registro de aulas</h1>
          <p className="muted" style={{ marginTop: 4 }}>
            Inicie aulas confirmadas, registre exercícios realizados e conclua com feedback
            pedagógico ao candidato (US12).
          </p>
        </div>

        <ErrorBanner message={error} />
        <SuccessBanner message={success} />

        {loading ? (
          <LoadingState message="Carregando aulas confirmadas..." />
        ) : (
          <div className="grid g2">
            <div className="panel stack">
              <h2>Concluir aula confirmada</h2>
              {confirmedBookings.length === 0 ? (
                <EmptyState
                  title="Nenhuma aula confirmada pendente de conclusão"
                  description="Confirme solicitações na aba Agenda para poder registrá-las aqui."
                />
              ) : (
                <form onSubmit={handleCompleteLesson} className="stack">
                  <div className="form-group">
                    <label className="form-label" htmlFor="reg-bk">
                      Selecione a aula confirmada
                    </label>
                    <select
                      id="reg-bk"
                      value={selectedBookingId}
                      onChange={(e) => handleSelectBooking(Number(e.target.value))}
                    >
                      {confirmedBookings.map((b) => (
                        <option key={b.id} value={b.id}>
                          Aula #{b.id} — {b.candidato_nome} ({formatDateTime(b.data_hora)})
                        </option>
                      ))}
                    </select>
                  </div>

                  {activeBooking && (
                    <div className="panel-compact row between">
                      <div>
                        <strong>{activeBooking.candidato_nome}</strong>
                        <br />
                        <small>
                          {LABELS_SERVICO[activeBooking.tipo_servico]} •{' '}
                          {activeBooking.duracao_minutos} min
                        </small>
                      </div>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        disabled={busy || Boolean(activeBooking.registro_aula_id)}
                        onClick={handleStartLesson}
                      >
                        {activeBooking.registro_aula_id ? 'Aula já iniciada' : 'Registrar início'}
                      </button>
                    </div>
                  )}

                  <div className="grid g2">
                    <div className="form-group">
                      <label className="form-label" htmlFor="rl-ini">
                        Horário inicial real *
                      </label>
                      <input
                        id="rl-ini"
                        type="datetime-local"
                        required
                        value={horaInicioReal}
                        onChange={(e) => setHoraInicioReal(e.target.value)}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label" htmlFor="rl-fim">
                        Horário final real *
                      </label>
                      <input
                        id="rl-fim"
                        type="datetime-local"
                        required
                        value={horaFimReal}
                        onChange={(e) => setHoraFimReal(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="rl-ex">
                      Exercícios realizados * (mín. 10 caracteres)
                    </label>
                    <textarea
                      id="rl-ex"
                      required
                      minLength={10}
                      placeholder="Ex.: Saída em aclive, controle de embreagem, baliza e conversões..."
                      value={exercicios}
                      onChange={(e) => setExercicios(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="rl-mel">
                      Pontos de melhoria * (mín. 5 caracteres)
                    </label>
                    <textarea
                      id="rl-mel"
                      required
                      minLength={5}
                      placeholder="Ex.: Suavizar troca de marchas e antecipar sinalização..."
                      value={pontosMelhoria}
                      onChange={(e) => setPontosMelhoria(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="rl-obs">
                      Observações adicionais (opcional)
                    </label>
                    <input
                      id="rl-obs"
                      type="text"
                      value={observacoes}
                      onChange={(e) => setObservacoes(e.target.value)}
                    />
                  </div>

                  <div className="note">
                    RN07: Registro pedagógico interno, sem validade de registro oficial junto à
                    autoridade de trânsito.
                  </div>

                  <button type="submit" className="btn" disabled={busy}>
                    {busy ? 'Concluindo aula...' : 'Concluir aula e liberar relatório'}
                  </button>
                </form>
              )}
            </div>

            <div className="panel stack">
              <h2>Relatórios já registrados ({logs.length})</h2>
              {logs.length === 0 ? (
                <p className="muted">Nenhum relatório registrado ainda.</p>
              ) : (
                logs.map((log) => (
                  <div key={log.id} className="panel-compact stack-sm">
                    <div className="row between">
                      <strong>
                        Aula #{log.agendamento_id} — {log.candidato_nome}
                      </strong>
                      <StatusBadge status={log.agendamento_status} />
                    </div>
                    <small>
                      {formatDateTime(log.hora_inicio_real)} até {formatDateTime(log.hora_fim_real)}
                    </small>
                    <p className="muted" style={{ fontSize: 12.5 }}>
                      <strong>Exercícios:</strong> {log.exercicios || 'Em andamento'}
                    </p>
                    {log.pontos_melhoria && (
                      <p className="muted" style={{ fontSize: 12.5 }}>
                        <strong>Melhorias:</strong> {log.pontos_melhoria}
                      </p>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
