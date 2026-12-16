import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AppShell } from '../../components/AppShell';
import { bookingService } from '../../services/booking.service';
import { Booking } from '../../types';
import { ApiError } from '../../services/api';
import { formatCurrency, formatDateTime, LABELS_SERVICO } from '../../utils/format';
import { StatusBadge } from '../../components/StatusBadge';
import { EmptyState, ErrorBanner, LoadingState, SuccessBanner } from '../../components/Feedback';

export function CandidateBookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<number | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await bookingService.list(statusFilter || undefined);
      setBookings(res.agendamentos);
      setError(null);
    } catch {
      setError('Erro ao carregar seus agendamentos.');
    } finally {
      setLoading(false);
    }
  }, [statusFilter]);

  useEffect(() => {
    load();
  }, [load]);

  async function handleCancel(bookingId: number) {
    setBusyId(bookingId);
    setError(null);
    setSuccess(null);
    try {
      await bookingService.updateStatus(bookingId, 'CANCELAR', 'Cancelado pelo candidato.');
      setSuccess(`Agendamento #${bookingId} cancelado.`);
      await load();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Erro ao cancelar agendamento.');
    } finally {
      setBusyId(null);
    }
  }

  async function handleRespondReschedule(bookingId: number, decisao: 'ACEITAR' | 'RECUSAR') {
    setBusyId(bookingId);
    setError(null);
    setSuccess(null);
    try {
      await bookingService.respondReschedule(bookingId, decisao);
      setSuccess(
        decisao === 'ACEITAR'
          ? `Novo horário aceito e confirmado para a aula #${bookingId}.`
          : `Proposta recusada para a aula #${bookingId}.`
      );
      await load();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Erro ao responder reagendamento.');
    } finally {
      setBusyId(null);
    }
  }

  return (
    <AppShell sectionTitle="Minhas aulas">
      <div className="stack">
        <div className="row between">
          <div>
            <h1>Minhas aulas</h1>
            <p className="muted" style={{ marginTop: 4 }}>
              Acompanhe solicitações, confirmações, reagendamentos e pagamentos demonstrativos.
            </p>
          </div>
          <Link to="/candidato/buscar" className="btn">
            Nova aula
          </Link>
        </div>

        <div className="row">
          <label className="form-label" htmlFor="bk-filter">
            Filtrar estado:
          </label>
          <select
            id="bk-filter"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            style={{ width: 230 }}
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
            title="Nenhum agendamento encontrado"
            description="Pesquise um instrutor verificado para solicitar sua primeira aula prática."
            action={
              <Link to="/candidato/buscar" className="btn">
                Buscar instrutores
              </Link>
            }
          />
        ) : (
          <div className="stack">
            {bookings.map((b) => (
              <article key={b.id} className="panel stack-sm">
                <div className="row between">
                  <div>
                    <div className="row" style={{ gap: 8 }}>
                      <strong>
                        Aula #{b.id} • {LABELS_SERVICO[b.tipo_servico] || b.tipo_servico}
                      </strong>
                      <StatusBadge status={b.status} />
                      {b.pagamento_status && (
                        <StatusBadge
                          status={b.pagamento_status}
                          labelOverride={`Pgto: ${b.pagamento_status.replace(/_/g, ' ')}`}
                        />
                      )}
                    </div>
                    <small>
                      Instrutor: <strong>{b.instrutor_nome}</strong> • {formatDateTime(b.data_hora)}{' '}
                      ({b.duracao_minutos} min)
                    </small>
                  </div>
                  <strong className="number" style={{ fontSize: 17 }}>
                    {formatCurrency(b.preco_contratado)}
                  </strong>
                </div>

                <small>
                  Ponto de encontro: {b.ponto_encontro}
                  {b.veiculo_modelo ? ` • Veículo: ${b.veiculo_modelo} (${b.veiculo_cambio})` : ''}
                </small>

                {b.status === 'REAGENDAMENTO_PROPOSTO' && b.data_hora_proposta && (
                  <div className="note stack-sm">
                    <div>
                      <strong>Proposta de reagendamento ({b.proposto_por}):</strong> novo horário{' '}
                      <strong>{formatDateTime(b.data_hora_proposta)}</strong>
                      {b.motivo_alteracao ? ` — Motivo: ${b.motivo_alteracao}` : ''}
                    </div>
                    {b.proposto_por === 'INSTRUTOR' && (
                      <div className="row">
                        <button
                          type="button"
                          className="btn btn-sm"
                          disabled={busyId === b.id}
                          onClick={() => handleRespondReschedule(b.id, 'ACEITAR')}
                        >
                          Aceitar novo horário
                        </button>
                        <button
                          type="button"
                          className="btn btn-outline btn-sm"
                          disabled={busyId === b.id}
                          onClick={() => handleRespondReschedule(b.id, 'RECUSAR')}
                        >
                          Recusar proposta
                        </button>
                      </div>
                    )}
                  </div>
                )}

                <div className="line" />
                <div className="row between">
                  <div className="row" style={{ gap: 8 }}>
                    {(b.status === 'CONFIRMADO' || b.status === 'CONCLUIDO') && (
                      <Link
                        to={`/candidato/mensagens?agendamento=${b.id}`}
                        className="btn btn-outline btn-sm"
                      >
                        Mensagens
                      </Link>
                    )}
                    {['SOLICITADO', 'CONFIRMADO', 'CONCLUIDO'].includes(b.status) &&
                      b.pagamento_status !== 'CONFIRMADO' && (
                        <Link
                          to={`/candidato/pagamentos?agendamento=${b.id}`}
                          className="btn btn-sm"
                        >
                          Pagamento demo
                        </Link>
                      )}
                    {b.status === 'CONCLUIDO' && !b.avaliacao_id && (
                      <Link
                        to={`/candidato/avaliacoes?agendamento=${b.id}`}
                        className="btn btn-sm"
                      >
                        Avaliar instrutor
                      </Link>
                    )}
                    {b.status === 'CONCLUIDO' && (
                      <Link to="/candidato/progresso" className="btn btn-outline btn-sm">
                        Ver relatório
                      </Link>
                    )}
                  </div>

                  {['SOLICITADO', 'CONFIRMADO', 'REAGENDAMENTO_PROPOSTO'].includes(b.status) && (
                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      disabled={busyId === b.id}
                      onClick={() => handleCancel(b.id)}
                    >
                      Cancelar aula
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
}
