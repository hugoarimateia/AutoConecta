import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AppShell } from '../../components/AppShell';
import { EmptyState, ErrorBanner, ErrorState, RefreshingBar } from '../../components/Feedback';
import { CalendarIcon } from '../../components/Icons';
import { Modal } from '../../components/Modal';
import { StatusBadge } from '../../components/StatusBadge';
import { BookingListSkeleton, Button, Card, FormField, Input, Tabs } from '../../components/ui';
import { useToast } from '../../contexts/ToastContext';
import { ApiError } from '../../services/api';
import { bookingService } from '../../services/booking.service';
import { Booking } from '../../types';
import { formatCurrency, formatDateTime, LABELS_SERVICO } from '../../utils/format';

export function InstructorSchedulePage() {
  const { pushToast } = useToast();
  const [allBookings, setAllBookings] = useState<Booking[]>([]);
  const [statusFilter, setStatusFilter] = useState('TODOS');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [loadError, setLoadError] = useState<unknown | null>(null);
  const [error, setError] = useState<string | null>(null);
  const hasLoadedRef = useRef(false);

  const [rescheduleTarget, setRescheduleTarget] = useState<Booking | null>(null);
  const [novaDataHora, setNovaDataHora] = useState('');
  const [motivoReag, setMotivoReag] = useState('');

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

  async function handleStatus(id: number, acao: 'CONFIRMAR' | 'RECUSAR' | 'CANCELAR') {
    setBusyId(id);
    setError(null);
    try {
      await bookingService.updateStatus(id, acao);
      const msg = `Agendamento #${id} atualizado (${acao}).`;
      pushToast(msg, acao === 'CONFIRMAR' ? 'success' : 'info');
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
    try {
      await bookingService.proposeReschedule(
        rescheduleTarget.id,
        novaDataHora.replace('T', ' '),
        motivoReag.trim()
      );
      pushToast('Proposta de reagendamento enviada.', 'success');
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
    try {
      await bookingService.respondReschedule(id, decisao);
      const msg = `Resposta de reagendamento registrada para a aula #${id}.`;
      pushToast(msg, decisao === 'ACEITAR' ? 'success' : 'info');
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

        <div className="row between">
          <Tabs
            ariaLabel="Filtrar agendamentos"
            items={tabItems}
            activeKey={statusFilter}
            onChange={setStatusFilter}
          />
          {refreshing && <RefreshingBar message="Atualizando agenda..." />}
        </div>

        <ErrorBanner message={error} />

        {loadError && !hasLoadedRef.current ? (
          <ErrorState error={loadError} onRetry={load} retrying={refreshing} />
        ) : loading ? (
          <BookingListSkeleton count={3} statusText="Carregando agendamentos..." />
        ) : bookings.length === 0 ? (
          <EmptyState
            icon={<CalendarIcon />}
            title="Nenhum agendamento neste filtro"
            description="Novas solicitações de candidatos aparecerão aqui automaticamente."
            action={
              <Link to="/instrutor/disponibilidade" className="btn btn-outline btn-sm">
                Configurar disponibilidade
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
                        Aula #{b.id} · {b.candidato_nome}
                      </strong>
                      <StatusBadge status={b.status} />
                    </div>
                    <small>
                      {LABELS_SERVICO[b.tipo_servico] || b.tipo_servico} ·{' '}
                      {formatDateTime(b.data_hora)} ({b.duracao_minutos} min) · {b.ponto_encontro}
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
                        <Button
                          size="sm"
                          disabled={busyId === b.id}
                          onClick={() => handleRespondReschedule(b.id, 'ACEITAR')}
                        >
                          Aceitar reagendamento
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          disabled={busyId === b.id}
                          onClick={() => handleRespondReschedule(b.id, 'RECUSAR')}
                        >
                          Recusar
                        </Button>
                      </div>
                    )}
                  </div>
                )}

                <div className="line" />

                <div className="row between">
                  <div className="row" style={{ gap: 8 }}>
                    {b.status === 'SOLICITADO' && (
                      <>
                        <Button
                          size="sm"
                          disabled={busyId === b.id}
                          onClick={() => handleStatus(b.id, 'CONFIRMAR')}
                        >
                          Aceitar aula
                        </Button>
                        <Button
                          variant="danger"
                          size="sm"
                          disabled={busyId === b.id}
                          onClick={() => handleStatus(b.id, 'RECUSAR')}
                        >
                          Recusar
                        </Button>
                      </>
                    )}

                    {(b.status === 'SOLICITADO' || b.status === 'CONFIRMADO') && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setRescheduleTarget(b);
                          setNovaDataHora(b.data_hora.slice(0, 16).replace(' ', 'T'));
                          setMotivoReag('');
                        }}
                      >
                        Propor reagendamento
                      </Button>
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
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={busyId === b.id}
                      onClick={() => handleStatus(b.id, 'CANCELAR')}
                    >
                      Cancelar
                    </Button>
                  )}
                </div>
              </Card>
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
            <FormField id="reag-dt" label="Nova data e horário" required>
              <Input
                id="reag-dt"
                type="datetime-local"
                required
                value={novaDataHora}
                onChange={(e) => setNovaDataHora(e.target.value)}
              />
            </FormField>
            <FormField id="reag-mot" label="Motivo da proposta" required>
              <textarea
                id="reag-mot"
                required
                minLength={3}
                placeholder="Informe o motivo do ajuste de horário..."
                value={motivoReag}
                onChange={(e) => setMotivoReag(e.target.value)}
              />
            </FormField>
            <div className="row between">
              <Button variant="outline" onClick={() => setRescheduleTarget(null)}>
                Cancelar
              </Button>
              <Button type="submit" loading={busyId !== null}>
                Enviar proposta
              </Button>
            </div>
          </form>
        </Modal>
      </div>
    </AppShell>
  );
}
