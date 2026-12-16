import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AppShell } from '../../components/AppShell';
import { bookingService } from '../../services/booking.service';
import { Booking } from '../../types';
import { ApiError } from '../../services/api';
import { formatCurrency, formatDateTime, LABELS_SERVICO } from '../../utils/format';
import { StatusBadge } from '../../components/StatusBadge';
import { Modal } from '../../components/Modal';
import { EmptyState, ErrorBanner, LoadingState, SuccessBanner } from '../../components/Feedback';

export function InstructorSchedulePage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Modal de reagendamento
  const [rescheduleTarget, setRescheduleTarget] = useState<Booking | null>(null);
  const [novaDataHora, setNovaDataHora] = useState('');
  const [motivoReag, setMotivoReag] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await bookingService.list(statusFilter || undefined);
      setBookings(res.agendamentos);
      setError(null);
    } catch {
      setError('Erro ao carregar sua agenda e solicitações.');
    } finally {
      setLoading(false);
    }
  }, [statusFilter]);

  useEffect(() => {
    load();
  }, [load]);

  async function handleStatus(id: number, acao: 'CONFIRMAR' | 'RECUSAR' | 'CANCELAR') {
    setBusyId(id);
    setError(null);
    setSuccess(null);
    try {
      await bookingService.updateStatus(id, acao);
      setSuccess(`Agendamento #${id} atualizado (${acao}).`);
      await load();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Erro ao alterar estado.');
    } finally {
      setBusyId(null);
    }
  }

  async function handleProposeReschedule(e: React.FormEvent) {
    e.preventDefault();
    if (!rescheduleTarget) return;
    setBusyId(rescheduleTarget.id);
    setError(null);
    setSuccess(null);
    try {
      await bookingService.proposeReschedule(
        rescheduleTarget.id,
        novaDataHora.replace('T', ' '),
        motivoReag.trim()
      );
      setSuccess(
        `Proposta de reagendamento enviada ao candidato para a aula #${rescheduleTarget.id}.`
      );
      setRescheduleTarget(null);
      setNovaDataHora('');
      setMotivoReag('');
      await load();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Erro ao propor reagendamento.');
    } finally {
      setBusyId(null);
    }
  }

  async function handleRespondReschedule(id: number, decisao: 'ACEITAR' | 'RECUSAR') {
    setBusyId(id);
    setError(null);
    setSuccess(null);
    try {
      await bookingService.respondReschedule(id, decisao);
      setSuccess(`Resposta de reagendamento registrada para a aula #${id}.`);
      await load();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Erro ao responder reagendamento.');
    } finally {
      setBusyId(null);
    }
  }

  return (
    <AppShell sectionTitle="Solicitações e agenda">
      <div className="stack">
        <div className="row between">
          <div>
            <h1>Solicitações e agenda</h1>
            <p className="muted" style={{ marginTop: 4 }}>
              Gerencie pedidos de aula, confirmações, reagendamentos e cancelamentos (US11 / RN02).
            </p>
          </div>
          <Link to="/instrutor/disponibilidade" className="btn btn-outline">
            Configurar horários
          </Link>
        </div>

        <div className="row">
          <label className="form-label" htmlFor="ins-ag-filter">
            Filtrar estado:
          </label>
          <select
            id="ins-ag-filter"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            style={{ width: 240 }}
          >
            <option value="">Todos os estados</option>
            <option value="SOLICITADO">Solicitado</option>
            <option value="CONFIRMADO">Confirmado</option>
            <option value="REAGENDAMENTO_PROPOSTO">Reagendamento proposto</option>
            <option value="CONCLUIDO">Concluído</option>
            <option value="RECUSADO">Recusado</option>
            <option value="CANCELADO">Cancelado</option>
          </select>
        </div>

        <ErrorBanner message={error} />
        <SuccessBanner message={success} />

        {loading ? (
          <LoadingState message="Carregando agendamentos..." />
        ) : bookings.length === 0 ? (
          <EmptyState
            title="Nenhum agendamento neste filtro"
            description="Novas solicitações de candidatos aparecerão aqui automaticamente."
          />
        ) : (
          <div className="stack">
            {bookings.map((b) => (
              <article key={b.id} className="panel stack-sm">
                <div className="row between">
                  <div>
                    <div className="row" style={{ gap: 8 }}>
                      <strong>
                        Aula #{b.id} • {b.candidato_nome}
                      </strong>
                      <StatusBadge status={b.status} />
                    </div>
                    <small>
                      {LABELS_SERVICO[b.tipo_servico] || b.tipo_servico} •{' '}
                      {formatDateTime(b.data_hora)} ({b.duracao_minutos} min) •{' '}
                      {b.ponto_encontro}
                    </small>
                  </div>
                  <strong className="number" style={{ fontSize: 17 }}>
                    {formatCurrency(b.preco_contratado)}
                  </strong>
                </div>

                {b.status === 'REAGENDAMENTO_PROPOSTO' && b.data_hora_proposta && (
                  <div className="note stack-sm">
                    <div>
                      <strong>Reagendamento proposto por {b.proposto_por}:</strong>{' '}
                      {formatDateTime(b.data_hora_proposta)}
                      {b.motivo_alteracao ? ` — ${b.motivo_alteracao}` : ''}
                    </div>
                    {b.proposto_por === 'CANDIDATO' && (
                      <div className="row">
                        <button
                          type="button"
                          className="btn btn-sm"
                          disabled={busyId === b.id}
                          onClick={() => handleRespondReschedule(b.id, 'ACEITAR')}
                        >
                          Aceitar reagendamento
                        </button>
                        <button
                          type="button"
                          className="btn btn-outline btn-sm"
                          disabled={busyId === b.id}
                          onClick={() => handleRespondReschedule(b.id, 'RECUSAR')}
                        >
                          Recusar
                        </button>
                      </div>
                    )}
                  </div>
                )}

                <div className="line" />
                <div className="row between">
                  <div className="row" style={{ gap: 8 }}>
                    {b.status === 'SOLICITADO' && (
                      <>
                        <button
                          type="button"
                          className="btn btn-sm"
                          disabled={busyId === b.id}
                          onClick={() => handleStatus(b.id, 'CONFIRMAR')}
                        >
                          Aceitar aula
                        </button>
                        <button
                          type="button"
                          className="btn btn-danger btn-sm"
                          disabled={busyId === b.id}
                          onClick={() => handleStatus(b.id, 'RECUSAR')}
                        >
                          Recusar
                        </button>
                      </>
                    )}

                    {(b.status === 'SOLICITADO' || b.status === 'CONFIRMADO') && (
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        onClick={() => {
                          setRescheduleTarget(b);
                          setNovaDataHora(b.data_hora.slice(0, 16).replace(' ', 'T'));
                          setMotivoReag('');
                        }}
                      >
                        Propor reagendamento
                      </button>
                    )}

                    {b.status === 'CONFIRMADO' && (
                      <Link to={`/instrutor/aulas?agendamento=${b.id}`} className="btn btn-sm">
                        Registrar / Concluir aula
                      </Link>
                    )}

                    {(b.status === 'CONFIRMADO' || b.status === 'CONCLUIDO') && (
                      <Link
                        to={`/instrutor/mensagens?agendamento=${b.id}`}
                        className="btn btn-outline btn-sm"
                      >
                        Chat
                      </Link>
                    )}
                  </div>

                  {['SOLICITADO', 'CONFIRMADO', 'REAGENDAMENTO_PROPOSTO'].includes(b.status) && (
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      disabled={busyId === b.id}
                      onClick={() => handleStatus(b.id, 'CANCELAR')}
                    >
                      Cancelar
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}

        <Modal
          open={Boolean(rescheduleTarget)}
          title={`Propor reagendamento — Aula #${rescheduleTarget?.id || ''}`}
          onClose={() => setRescheduleTarget(null)}
        >
          <form onSubmit={handleProposeReschedule} className="stack">
            <p className="muted">
              O horário original ({formatDateTime(rescheduleTarget?.data_hora)}) permanece
              preservado até a resposta do candidato.
            </p>
            <div className="form-group">
              <label className="form-label" htmlFor="reag-dt">
                Nova data e horário *
              </label>
              <input
                id="reag-dt"
                type="datetime-local"
                required
                value={novaDataHora}
                onChange={(e) => setNovaDataHora(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="reag-mot">
                Motivo da proposta *
              </label>
              <textarea
                id="reag-mot"
                required
                minLength={3}
                placeholder="Informe o motivo do ajuste de horário..."
                value={motivoReag}
                onChange={(e) => setMotivoReag(e.target.value)}
              />
            </div>
            <div className="row">
              <button type="submit" className="btn" disabled={busyId !== null}>
                Enviar proposta
              </button>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setRescheduleTarget(null)}
              >
                Cancelar
              </button>
            </div>
          </form>
        </Modal>
      </div>
    </AppShell>
  );
}
