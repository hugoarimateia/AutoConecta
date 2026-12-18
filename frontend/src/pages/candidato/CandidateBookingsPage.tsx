import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AppShell } from '../../components/AppShell';
import { EmptyState, ErrorBanner, ErrorState, RefreshingBar } from '../../components/Feedback';
import { CalendarIcon } from '../../components/Icons';
import { Modal } from '../../components/Modal';
import { StatusBadge } from '../../components/StatusBadge';
import { BookingListSkeleton, Button, Card, Tabs } from '../../components/ui';
import { useToast } from '../../contexts/ToastContext';
import { ApiError } from '../../services/api';
import { bookingService } from '../../services/booking.service';
import { Booking } from '../../types';
import { formatCurrency, formatDateTime, LABELS_SERVICO } from '../../utils/format';

export function CandidateBookingsPage() {
  const { pushToast } = useToast();
  const [allBookings, setAllBookings] = useState<Booking[]>([]);
  const [statusFilter, setStatusFilter] = useState('TODOS');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [loadError, setLoadError] = useState<unknown | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [cancelTarget, setCancelTarget] = useState<Booking | null>(null);
  const hasLoadedRef = useRef(false);

  const load = useCallback(async () => {
    if (hasLoadedRef.current) setRefreshing(true);
    else setLoading(true);
    try {
      const res = await bookingService.list();
      hasLoadedRef.current = true;
      setAllBookings(res.agendamentos);
      setLoadError(null);
    } catch (err) {
      setLoadError(err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const bookings = useMemo(() => {
    if (statusFilter === 'TODOS') return allBookings;
    return allBookings.filter((b) => b.status === statusFilter);
  }, [allBookings, statusFilter]);

  const tabItems = useMemo(
    () => [
      { key: 'TODOS', label: 'Todos', count: allBookings.length },
      {
        key: 'SOLICITADO',
        label: 'Solicitados',
        count: allBookings.filter((b) => b.status === 'SOLICITADO').length,
      },
      {
        key: 'CONFIRMADO',
        label: 'Confirmados',
        count: allBookings.filter((b) => b.status === 'CONFIRMADO').length,
      },
      {
        key: 'REAGENDAMENTO_PROPOSTO',
        label: 'Reagendamentos',
        count: allBookings.filter((b) => b.status === 'REAGENDAMENTO_PROPOSTO').length,
      },
      {
        key: 'CONCLUIDO',
        label: 'Concluídos',
        count: allBookings.filter((b) => b.status === 'CONCLUIDO').length,
      },
    ],
    [allBookings]
  );

  async function confirmCancel() {
    if (!cancelTarget) return;
    const bookingId = cancelTarget.id;
    setBusyId(bookingId);
    setError(null);
    try {
      await bookingService.updateStatus(bookingId, 'CANCELAR', 'Cancelado pelo candidato.');
      pushToast(`Agendamento #${bookingId} cancelado.`, 'info');
      setCancelTarget(null);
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
    try {
      await bookingService.respondReschedule(bookingId, decisao);
      const msg =
        decisao === 'ACEITAR'
          ? `Novo horário aceito e confirmado para a aula #${bookingId}.`
          : `Proposta recusada para a aula #${bookingId}.`;
      pushToast(msg, decisao === 'ACEITAR' ? 'success' : 'info');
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

        <div className="row between">
          <Tabs
            ariaLabel="Filtrar aulas por situação"
            items={tabItems}
            activeKey={statusFilter}
            onChange={setStatusFilter}
          />
          {refreshing && <RefreshingBar message="Atualizando aulas..." />}
        </div>

        <ErrorBanner message={error} />

        {loadError && !hasLoadedRef.current ? (
          <ErrorState error={loadError} onRetry={load} retrying={refreshing} />
        ) : loading ? (
          <BookingListSkeleton count={3} statusText="Carregando agendamentos..." />
        ) : bookings.length === 0 ? (
          <EmptyState
            icon={<CalendarIcon />}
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
              <Card key={b.id} className="stack-sm">
                <div className="row between">
                  <div>
                    <div className="row" style={{ gap: 8 }}>
                      <strong>
                        Aula #{b.id} · {LABELS_SERVICO[b.tipo_servico] || b.tipo_servico}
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
                      Instrutor: <strong>{b.instrutor_nome}</strong> · {formatDateTime(b.data_hora)}{' '}
                      ({b.duracao_minutos} min)
                    </small>
                  </div>
                  <strong className="number" style={{ fontSize: 17 }}>
                    {formatCurrency(b.preco_contratado)}
                  </strong>
                </div>

                <small>
                  Ponto de encontro: {b.ponto_encontro}
                  {b.veiculo_modelo ? ` · Veículo: ${b.veiculo_modelo} (${b.veiculo_cambio})` : ''}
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
                        <Button
                          size="sm"
                          disabled={busyId === b.id}
                          onClick={() => handleRespondReschedule(b.id, 'ACEITAR')}
                        >
                          Aceitar novo horário
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          disabled={busyId === b.id}
                          onClick={() => handleRespondReschedule(b.id, 'RECUSAR')}
                        >
                          Recusar proposta
                        </Button>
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
                    <Button
                      variant="danger"
                      size="sm"
                      disabled={busyId === b.id}
                      onClick={() => setCancelTarget(b)}
                    >
                      Cancelar aula
                    </Button>
                  )}
                </div>
              </Card>
            ))}
          </div>
        )}

        <Modal
          open={Boolean(cancelTarget)}
          size="sm"
          title={cancelTarget ? `Cancelar aula #${cancelTarget.id}?` : 'Cancelar aula'}
          onClose={() => setCancelTarget(null)}
        >
          {cancelTarget && (
            <div className="stack">
              <p className="muted">
                Você está prestes a cancelar a aula com{' '}
                <strong>{cancelTarget.instrutor_nome}</strong> em{' '}
                <strong>{formatDateTime(cancelTarget.data_hora)}</strong>. Essa ação libera o
                horário na agenda do instrutor.
              </p>
              <div className="row between">
                <Button variant="outline" onClick={() => setCancelTarget(null)}>
                  Manter aula
                </Button>
                <Button
                  variant="danger"
                  loading={busyId === cancelTarget.id}
                  onClick={confirmCancel}
                >
                  Confirmar cancelamento
                </Button>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </AppShell>
  );
}
