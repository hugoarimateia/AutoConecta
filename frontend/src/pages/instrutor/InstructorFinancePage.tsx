import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AppShell } from '../../components/AppShell';
import { EmptyState, ErrorState, RefreshingBar } from '../../components/Feedback';
import { WalletIcon } from '../../components/Icons';
import { StatusBadge } from '../../components/StatusBadge';
import { Badge, Card, DashboardStat, FinanceSkeleton, Select } from '../../components/ui';
import { bookingService } from '../../services/booking.service';
import { PaymentItem } from '../../types';
import { formatCurrency, formatDateTime, LABELS_MEIO_PAGAMENTO } from '../../utils/format';

export function InstructorFinancePage() {
  const [items, setItems] = useState<PaymentItem[]>([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [feePercent, setFeePercent] = useState(10);
  const [resumo, setResumo] = useState({
    receita_bruta: 0,
    total_taxas: 0,
    valor_liquido: 0,
    total_pendente: 0,
    qtd_confirmados: 0,
    qtd_pendentes: 0,
    qtd_recusados: 0,
  });
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<unknown | null>(null);
  const hasLoadedRef = useRef(false);

  const load = useCallback(async () => {
    if (hasLoadedRef.current) setRefreshing(true);
    else setLoading(true);
    try {
      const res = await bookingService.listPayments(statusFilter || undefined);
      hasLoadedRef.current = true;
      setItems(res.items);
      setFeePercent(res.percentual_taxa);
      if (res.resumo) setResumo(res.resumo);
      setError(null);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [statusFilter]);

  useEffect(() => {
    load();
  }, [load]);

  const totalCombined = resumo.receita_bruta + resumo.total_pendente;
  const confirmedPct = totalCombined > 0 ? Math.round((resumo.receita_bruta / totalCombined) * 100) : 0;
  const pendingPct = totalCombined > 0 ? 100 - confirmedPct : 0;

  return (
    <AppShell sectionTitle="Financeiro">
      <div className="stack">
        <div className="row between">
          <div>
            <h1>Financeiro</h1>
            <p className="muted" style={{ marginTop: 4 }}>
              Indicadores calculados a partir dos lançamentos registrados na plataforma (US13).
            </p>
          </div>
          <Badge tone="accent">Simulação acadêmica · Taxa {feePercent}%</Badge>
        </div>

        {refreshing && <RefreshingBar message="Atualizando resumo financeiro..." />}

        {error && !hasLoadedRef.current ? (
          <ErrorState error={error} onRetry={load} retrying={refreshing} />
        ) : loading ? (
          <FinanceSkeleton statusText="Calculando resumo financeiro..." />
        ) : (
          <>
            <div className="grid g3">
              <DashboardStat
                label="Receita bruta"
                value={formatCurrency(resumo.receita_bruta)}
                hint={`${resumo.qtd_confirmados} pagamento(s) demonstrativo(s) confirmado(s)`}
                icon={<WalletIcon />}
              />
              <DashboardStat
                label={`Taxas da plataforma (${feePercent}%)`}
                value={formatCurrency(resumo.total_taxas)}
                hint="Percentual demonstrativo configurável"
              />
              <DashboardStat
                label="Valor líquido"
                value={formatCurrency(resumo.valor_liquido)}
                hint="Receita bruta menos taxas (repasse demonstrativo)"
                icon={<WalletIcon />}
                accent
              />
            </div>

            <Card className="stack">
              <h2>Situação demonstrativa dos repasses</h2>
              <div className="row between">
                <span>Confirmado (simulado)</span>
                <strong className="number">{formatCurrency(resumo.receita_bruta)}</strong>
              </div>
              <div className="bar">
                <span style={{ width: `${confirmedPct}%` }} />
              </div>

              <div className="row between">
                <span>Aguardando confirmação ({resumo.qtd_pendentes})</span>
                <strong className="number">{formatCurrency(resumo.total_pendente)}</strong>
              </div>
              <div className="bar">
                <span style={{ width: `${pendingPct}%`, background: 'var(--border-strong)' }} />
              </div>

              <div className="note">
                Nenhum pagamento ou repasse bancário real é realizado neste ambiente acadêmico (RN04).
              </div>
            </Card>

            <Card className="stack">
              <div className="row between">
                <h2>Histórico de pagamentos ({items.length})</h2>
                <div style={{ width: 230, maxWidth: '100%' }}>
                  <Select
                    aria-label="Filtrar pagamentos por estado"
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                  >
                    <option value="">Todos os estados</option>
                    <option value="CONFIRMADO">Confirmado</option>
                    <option value="AGUARDANDO_CONFIRMACAO">Aguardando confirmação</option>
                    <option value="RECUSADO">Recusado</option>
                    <option value="CANCELADO">Cancelado</option>
                    <option value="ESTORNADO">Estornado</option>
                  </Select>
                </div>
              </div>

              {items.length === 0 ? (
                <EmptyState
                  icon={<WalletIcon />}
                  compact
                  title="Nenhum lançamento encontrado"
                  description="Pagamentos demonstrativos vinculados às suas aulas aparecerão aqui."
                />
              ) : (
                <div className="table-wrapper" tabIndex={0} role="region" aria-label="Histórico financeiro">
                  <table className="table responsive-stack">
                    <thead>
                      <tr>
                        <th scope="col">Aula / Candidato</th>
                        <th scope="col">Meio</th>
                        <th scope="col">Valor bruto</th>
                        <th scope="col">Taxa</th>
                        <th scope="col">Líquido</th>
                        <th scope="col">Estado</th>
                      </tr>
                    </thead>
                    <tbody>
                      {items.map((p) => (
                        <tr key={p.id}>
                          <td data-label="Aula / Candidato">
                            <strong>
                              Aula #{p.agendamento_id} · {p.candidato_nome}
                            </strong>
                            <br />
                            <small>{formatDateTime(p.agendamento_data_hora)}</small>
                          </td>
                          <td data-label="Meio">
                            {LABELS_MEIO_PAGAMENTO[p.meio_pagamento] || p.meio_pagamento}
                          </td>
                          <td data-label="Valor bruto" className="number">
                            {formatCurrency(p.valor_total)}
                          </td>
                          <td data-label="Taxa" className="number">
                            {p.status === 'CONFIRMADO' ? formatCurrency(p.taxa_plataforma) : '—'}
                          </td>
                          <td data-label="Líquido" className="number">
                            {p.status === 'CONFIRMADO' ? (
                              <strong className="yellow">{formatCurrency(p.valor_liquido)}</strong>
                            ) : (
                              '—'
                            )}
                          </td>
                          <td data-label="Estado">
                            <StatusBadge status={p.status} />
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
