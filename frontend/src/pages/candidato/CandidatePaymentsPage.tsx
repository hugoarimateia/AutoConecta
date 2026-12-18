import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AppShell } from '../../components/AppShell';
import { EmptyState, ErrorBanner, ErrorState, RefreshingBar, SuccessBanner } from '../../components/Feedback';
import { StatusBadge } from '../../components/StatusBadge';
import { Badge, Button, Card, FinanceSkeleton, FormField, RadioGroup, Select } from '../../components/ui';
import { useToast } from '../../contexts/ToastContext';
import { ApiError } from '../../services/api';
import { bookingService } from '../../services/booking.service';
import { Booking, MeioPagamento, PaymentItem } from '../../types';
import { formatCurrency, formatDateTime, LABELS_MEIO_PAGAMENTO } from '../../utils/format';

export function CandidatePaymentsPage() {
  const { pushToast } = useToast();
  const [searchParams] = useSearchParams();
  const preselectedBookingId = Number(searchParams.get('agendamento') || 0);

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [payments, setPayments] = useState<PaymentItem[]>([]);
  const [feePercent, setFeePercent] = useState(10);
  const [selectedBookingId, setSelectedBookingId] = useState<number>(preselectedBookingId);
  const [meioPagamento, setMeioPagamento] = useState<MeioPagamento>('PIX_DEMO');

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [loadError, setLoadError] = useState<unknown | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const hasLoadedRef = useRef(false);

  const load = useCallback(async () => {
    if (hasLoadedRef.current) setRefreshing(true);
    else setLoading(true);
    try {
      const [bookRes, payRes] = await Promise.all([
        bookingService.list(),
        bookingService.listPayments(),
      ]);
      hasLoadedRef.current = true;
      setBookings(bookRes.agendamentos);
      setPayments(payRes.items);
      setFeePercent(payRes.percentual_taxa);

      const payable = bookRes.agendamentos.filter(
        (b) =>
          ['SOLICITADO', 'CONFIRMADO', 'CONCLUIDO'].includes(b.status) &&
          b.pagamento_status !== 'CONFIRMADO' &&
          b.pagamento_status !== 'AGUARDANDO_CONFIRMACAO'
      );
      if (preselectedBookingId && payable.some((b) => b.id === preselectedBookingId)) {
        setSelectedBookingId(preselectedBookingId);
      } else if (payable.length > 0 && !selectedBookingId) {
        setSelectedBookingId(payable[0].id);
      }
      setLoadError(null);
    } catch (err) {
      setLoadError(err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [preselectedBookingId, selectedBookingId]);

  useEffect(() => {
    load();
  }, [load]);

  const payableBookings = bookings.filter(
    (b) =>
      ['SOLICITADO', 'CONFIRMADO', 'CONCLUIDO'].includes(b.status) &&
      b.pagamento_status !== 'CONFIRMADO' &&
      b.pagamento_status !== 'AGUARDANDO_CONFIRMACAO'
  );

  async function handleStartPayment(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedBookingId) return;
    setBusy(true);
    setError(null);
    setSuccess(null);
    try {
      const res = await bookingService.createPayment(selectedBookingId, meioPagamento);
      const msg = `Transação demonstrativa ${res.pagamento.transacao_externa_id} criada em AGUARDANDO_CONFIRMACAO.`;
      setSuccess(msg);
      pushToast('Cobrança demonstrativa iniciada.', 'info');
      await load();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Erro ao iniciar pagamento demonstrativo.');
    } finally {
      setBusy(false);
    }
  }

  async function handleSimulate(
    paymentId: number,
    evento: 'CONFIRMAR' | 'RECUSAR' | 'CANCELAR' | 'ESTORNAR'
  ) {
    setBusy(true);
    setError(null);
    setSuccess(null);
    try {
      const idempotencyKey = `ui-${paymentId}-${evento}-${Date.now()}`;
      const res = await bookingService.simulatePayment(paymentId, evento, idempotencyKey);
      const msg = `Evento ${evento} processado pelo MockPaymentProvider. Novo estado: ${res.payment.status}.`;
      setSuccess(msg);
      pushToast(`Pagamento atualizado: ${res.payment.status}.`, evento === 'CONFIRMAR' ? 'success' : 'info');
      await load();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Erro ao simular evento de pagamento.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <AppShell sectionTitle="Pagamentos demonstrativos">
      <div className="stack">
        <div className="row between">
          <div>
            <h1>Pagamentos</h1>
            <p className="muted" style={{ marginTop: 4 }}>
              Fluxo financeiro demonstrativo processado pelo provedor simulado (RN04).
            </p>
          </div>
          <Badge tone="accent">Simulação acadêmica · Taxa demo {feePercent}%</Badge>
        </div>

        <div className="note">
          <strong>Aviso importante (RN04):</strong> Nenhum pagamento real é efetuado neste ambiente.
          Não informe dados reais de cartão, CVV ou contas bancárias.
        </div>

        {refreshing && <RefreshingBar message="Atualizando transações..." />}

        <ErrorBanner message={error} />
        <SuccessBanner message={success} />

        {loadError && !hasLoadedRef.current ? (
          <ErrorState error={loadError} onRetry={load} retrying={refreshing} />
        ) : loading ? (
          <FinanceSkeleton statusText="Carregando pagamentos..." />
        ) : (
          <>
            <Card className="stack">
              <h2>Iniciar novo pagamento demonstrativo</h2>
              {payableBookings.length === 0 ? (
                <p className="muted">
                  Todos os seus agendamentos ativos já possuem pagamento iniciado ou confirmado.
                </p>
              ) : (
                <form onSubmit={handleStartPayment} className="stack">
                  <FormField id="pay-booking" label="Selecione a aula">
                    <Select
                      id="pay-booking"
                      value={selectedBookingId || ''}
                      onChange={(e) => setSelectedBookingId(Number(e.target.value))}
                      required
                    >
                      <option value="">Selecione...</option>
                      {payableBookings.map((b) => (
                        <option key={b.id} value={b.id}>
                          Aula #{b.id} — {b.instrutor_nome} ({formatDateTime(b.data_hora)}) ·{' '}
                          {formatCurrency(b.preco_contratado)}
                        </option>
                      ))}
                    </Select>
                  </FormField>

                  <fieldset style={{ border: 0, padding: 0, margin: 0 }} className="stack-sm">
                    <legend className="form-label">Meio de pagamento demonstrativo</legend>
                    <RadioGroup
                      name="meio_pagamento"
                      value={meioPagamento}
                      onChange={(val) => setMeioPagamento(val as MeioPagamento)}
                      options={(['PIX_DEMO', 'CARTAO_DEMO', 'BOLETO_DEMO'] as MeioPagamento[]).map(
                        (meio) => ({
                          value: meio,
                          label: LABELS_MEIO_PAGAMENTO[meio],
                        })
                      )}
                    />
                  </fieldset>

                  <div>
                    <Button type="submit" loading={busy} disabled={!selectedBookingId}>
                      {busy ? 'Gerando transação...' : 'Gerar cobrança demonstrativa'}
                    </Button>
                  </div>
                </form>
              )}
            </Card>

            <Card className="stack">
              <h2>Histórico e simulação de eventos ({payments.length})</h2>
              {payments.length === 0 ? (
                <EmptyState
                  icon="payment"
                  title="Nenhum pagamento registrado"
                  description="Inicie uma cobrança demonstrativa acima para testar os eventos simulados."
                />
              ) : (
                <div className="table-wrapper" tabIndex={0} role="region" aria-label="Tabela de pagamentos">
                  <table className="table responsive-stack">
                    <thead>
                      <tr>
                        <th scope="col">Aula / Instrutor</th>
                        <th scope="col">Transação</th>
                        <th scope="col">Meio</th>
                        <th scope="col">Total</th>
                        <th scope="col">Estado</th>
                        <th scope="col">Simular evento</th>
                      </tr>
                    </thead>
                    <tbody>
                      {payments.map((p) => (
                        <tr key={p.id}>
                          <td data-label="Aula / Instrutor">
                            <strong>Aula #{p.agendamento_id}</strong>
                            <br />
                            <small>{p.instrutor_nome}</small>
                          </td>
                          <td data-label="Transação">
                            <code style={{ fontSize: 11 }}>{p.transacao_externa_id}</code>
                          </td>
                          <td data-label="Meio">
                            {LABELS_MEIO_PAGAMENTO[p.meio_pagamento] || p.meio_pagamento}
                          </td>
                          <td data-label="Total" className="number">
                            <strong>{formatCurrency(p.valor_total)}</strong>
                          </td>
                          <td data-label="Estado">
                            <StatusBadge status={p.status} />
                          </td>
                          <td data-label="Ações">
                            <div className="row" style={{ gap: 6 }}>
                              {p.status === 'AGUARDANDO_CONFIRMACAO' && (
                                <>
                                  <Button
                                    size="sm"
                                    disabled={busy}
                                    onClick={() => handleSimulate(p.id, 'CONFIRMAR')}
                                  >
                                    Confirmar
                                  </Button>
                                  <Button
                                    variant="danger"
                                    size="sm"
                                    disabled={busy}
                                    onClick={() => handleSimulate(p.id, 'RECUSAR')}
                                  >
                                    Recusar
                                  </Button>
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    disabled={busy}
                                    onClick={() => handleSimulate(p.id, 'CANCELAR')}
                                  >
                                    Cancelar
                                  </Button>
                                </>
                              )}
                              {p.status === 'CONFIRMADO' && (
                                <Button
                                  variant="outline"
                                  size="sm"
                                  disabled={busy}
                                  onClick={() => handleSimulate(p.id, 'ESTORNAR')}
                                >
                                  Simular estorno
                                </Button>
                              )}
                              {['RECUSADO', 'CANCELADO', 'ESTORNADO'].includes(p.status) && (
                                <small>Finalizado</small>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </Card>
          </>
        )}
      </div>
    </AppShell>
  );
}
