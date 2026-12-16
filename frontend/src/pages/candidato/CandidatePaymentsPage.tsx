import React, { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AppShell } from '../../components/AppShell';
import { bookingService } from '../../services/booking.service';
import { Booking, MeioPagamento, PaymentItem } from '../../types';
import { ApiError } from '../../services/api';
import { formatCurrency, formatDateTime, LABELS_MEIO_PAGAMENTO } from '../../utils/format';
import { StatusBadge } from '../../components/StatusBadge';
import { EmptyState, ErrorBanner, LoadingState, SuccessBanner } from '../../components/Feedback';

export function CandidatePaymentsPage() {
  const [searchParams] = useSearchParams();
  const preselectedBookingId = Number(searchParams.get('agendamento') || 0);

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [payments, setPayments] = useState<PaymentItem[]>([]);
  const [feePercent, setFeePercent] = useState(10);
  const [selectedBookingId, setSelectedBookingId] = useState<number>(preselectedBookingId);
  const [meioPagamento, setMeioPagamento] = useState<MeioPagamento>('PIX_DEMO');

  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [bookRes, payRes] = await Promise.all([
        bookingService.list(),
        bookingService.listPayments(),
      ]);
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
      setError(null);
    } catch {
      setError('Erro ao carregar dados financeiros demonstrativos.');
    } finally {
      setLoading(false);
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
      setSuccess(
        `Transação demonstrativa ${res.pagamento.transacao_externa_id} criada em AGUARDANDO_CONFIRMACAO. Simule o evento do provedor abaixo.`
      );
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
      setSuccess(
        `Evento ${evento} processado pelo MockPaymentProvider. Novo estado: ${res.payment.status}.`
      );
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
              Fluxo financeiro exclusivamente demonstrativo processado pelo provedor local (RN04).
            </p>
          </div>
          <span className="chip">Simulação acadêmica • Taxa demo {feePercent}%</span>
        </div>

        <div className="note">
          <strong>Aviso importante (RN04):</strong> Nenhum pagamento real é efetuado neste ambiente.
          Não informe dados reais de cartão, CVV ou contas bancárias. Os estados somente mudam após
          evento inequívoco do <code>MockPaymentProvider</code> no servidor.
        </div>

        <ErrorBanner message={error} />
        <SuccessBanner message={success} />

        {loading ? (
          <LoadingState message="Carregando pagamentos..." />
        ) : (
          <>
            <div className="panel stack">
              <h2>Iniciar novo pagamento demonstrativo</h2>
              {payableBookings.length === 0 ? (
                <p className="muted">
                  Todos os seus agendamentos ativos já possuem pagamento iniciado ou confirmado.
                </p>
              ) : (
                <form onSubmit={handleStartPayment} className="stack">
                  <div className="grid g2">
                    <div className="form-group">
                      <label className="form-label" htmlFor="pay-booking">
                        Selecione a aula
                      </label>
                      <select
                        id="pay-booking"
                        value={selectedBookingId || ''}
                        onChange={(e) => setSelectedBookingId(Number(e.target.value))}
                        required
                      >
                        <option value="">Selecione...</option>
                        {payableBookings.map((b) => (
                          <option key={b.id} value={b.id}>
                            Aula #{b.id} — {b.instrutor_nome} ({formatDateTime(b.data_hora)}) •{' '}
                            {formatCurrency(b.preco_contratado)}
                          </option>
                        ))}
                      </select>
                    </div>

                    <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
                      <legend className="form-label" style={{ marginBottom: 6 }}>
                        Meio de pagamento demonstrativo
                      </legend>
                      <div className="row">
                        {(['PIX_DEMO', 'CARTAO_DEMO', 'BOLETO_DEMO'] as MeioPagamento[]).map(
                          (meio) => (
                            <label
                              key={meio}
                              className="panel-compact row"
                              style={{
                                cursor: 'pointer',
                                borderColor: meioPagamento === meio ? 'var(--accent)' : undefined,
                              }}
                            >
                              <input
                                type="radio"
                                name="meio_pagamento"
                                value={meio}
                                checked={meioPagamento === meio}
                                onChange={() => setMeioPagamento(meio)}
                              />
                              <span>{LABELS_MEIO_PAGAMENTO[meio]}</span>
                            </label>
                          )
                        )}
                      </div>
                    </fieldset>
                  </div>

                  <div>
                    <button type="submit" className="btn" disabled={busy || !selectedBookingId}>
                      {busy ? 'Gerando transação...' : 'Gerar cobrança demonstrativa'}
                    </button>
                  </div>
                </form>
              )}
            </div>

            <div className="panel stack">
              <h2>Histórico e simulação de eventos ({payments.length})</h2>
              {payments.length === 0 ? (
                <EmptyState
                  title="Nenhum pagamento registrado"
                  description="Inicie uma cobrança demonstrativa acima para testar os eventos do provedor local."
                />
              ) : (
                <div className="table-wrapper" tabIndex={0} role="region" aria-label="Tabela de pagamentos">
                  <table className="table">
                    <thead>
                      <tr>
                        <th scope="col">Aula / Instrutor</th>
                        <th scope="col">Transação</th>
                        <th scope="col">Meio</th>
                        <th scope="col">Total</th>
                        <th scope="col">Estado</th>
                        <th scope="col">Simular evento (Provedor local)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {payments.map((p) => (
                        <tr key={p.id}>
                          <td>
                            <strong>Aula #{p.agendamento_id}</strong>
                            <br />
                            <small>{p.instrutor_nome}</small>
                          </td>
                          <td>
                            <code style={{ fontSize: 11 }}>{p.transacao_externa_id}</code>
                          </td>
                          <td>{LABELS_MEIO_PAGAMENTO[p.meio_pagamento] || p.meio_pagamento}</td>
                          <td className="number">
                            <strong>{formatCurrency(p.valor_total)}</strong>
                          </td>
                          <td>
                            <StatusBadge status={p.status} />
                          </td>
                          <td>
                            <div className="row" style={{ gap: 6 }}>
                              {p.status === 'AGUARDANDO_CONFIRMACAO' && (
                                <>
                                  <button
                                    type="button"
                                    className="btn btn-success btn-sm"
                                    disabled={busy}
                                    onClick={() => handleSimulate(p.id, 'CONFIRMAR')}
                                  >
                                    Confirmar
                                  </button>
                                  <button
                                    type="button"
                                    className="btn btn-danger btn-sm"
                                    disabled={busy}
                                    onClick={() => handleSimulate(p.id, 'RECUSAR')}
                                  >
                                    Recusar
                                  </button>
                                  <button
                                    type="button"
                                    className="btn btn-outline btn-sm"
                                    disabled={busy}
                                    onClick={() => handleSimulate(p.id, 'CANCELAR')}
                                  >
                                    Cancelar
                                  </button>
                                </>
                              )}
                              {p.status === 'CONFIRMADO' && (
                                <button
                                  type="button"
                                  className="btn btn-outline btn-sm"
                                  disabled={busy}
                                  onClick={() => handleSimulate(p.id, 'ESTORNAR')}
                                >
                                  Simular estorno
                                </button>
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
            </div>
          </>
        )}
      </div>
    </AppShell>
  );
}
