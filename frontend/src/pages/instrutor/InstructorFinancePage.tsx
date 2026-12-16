import React, { useCallback, useEffect, useState } from 'react';
import { AppShell } from '../../components/AppShell';
import { bookingService } from '../../services/booking.service';
import { PaymentItem } from '../../types';
import { formatCurrency, formatDateTime, LABELS_MEIO_PAGAMENTO } from '../../utils/format';
import { StatusBadge } from '../../components/StatusBadge';
import { EmptyState, ErrorBanner, LoadingState } from '../../components/Feedback';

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
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await bookingService.listPayments(statusFilter || undefined);
      setItems(res.items);
      setFeePercent(res.percentual_taxa);
      if (res.resumo) setResumo(res.resumo);
      setError(null);
    } catch {
      setError('Erro ao carregar dados financeiros do banco.');
    } finally {
      setLoading(false);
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
              Indicadores calculados diretamente a partir do banco de dados MySQL (US13).
            </p>
          </div>
          <span className="chip">Simulação acadêmica • Taxa {feePercent}%</span>
        </div>

        <ErrorBanner message={error} />

        {loading ? (
          <LoadingState message="Calculando resumo financeiro..." />
        ) : (
          <>
            <div className="grid g3">
              <div className="panel">
                <div className="muted">Receita bruta</div>
                <div className="metric number">{formatCurrency(resumo.receita_bruta)}</div>
                <small>{resumo.qtd_confirmados} pagamento(s) demonstrativo(s) confirmado(s)</small>
              </div>
              <div className="panel">
                <div className="muted">Taxas da plataforma ({feePercent}%)</div>
                <div className="metric number">{formatCurrency(resumo.total_taxas)}</div>
                <small>Percentual demonstrativo configurável</small>
              </div>
              <div className="panel">
                <div className="muted">Valor líquido</div>
                <div className="metric number yellow">{formatCurrency(resumo.valor_liquido)}</div>
                <small>Receita bruta menos taxas (repasse demonstrativo)</small>
              </div>
            </div>

            <div className="panel stack">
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
                <span style={{ width: `${pendingPct}%`, background: '#85878e' }} />
              </div>

              <div className="note">
                Nenhum pagamento ou repasse bancário real é realizado neste ambiente acadêmico (RN04).
              </div>
            </div>

            <div className="panel stack">
              <div className="row between">
                <h2>Histórico de pagamentos ({items.length})</h2>
                <select
                  aria-label="Filtrar pagamentos por estado"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  style={{ width: 230 }}
                >
                  <option value="">Todos os estados</option>
                  <option value="CONFIRMADO">Confirmado</option>
                  <option value="AGUARDANDO_CONFIRMACAO">Aguardando confirmação</option>
                  <option value="RECUSADO">Recusado</option>
                  <option value="CANCELADO">Cancelado</option>
                  <option value="ESTORNADO">Estornado</option>
                </select>
              </div>

              {items.length === 0 ? (
                <EmptyState
                  title="Nenhum lançamento encontrado"
                  description="Pagamentos demonstrativos vinculados às suas aulas aparecerão aqui."
                />
              ) : (
                <div className="table-wrapper" tabIndex={0}>
                  <table className="table">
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
                          <td>
                            <strong>
                              Aula #{p.agendamento_id} • {p.candidato_nome}
                            </strong>
                            <br />
                            <small>{formatDateTime(p.agendamento_data_hora)}</small>
                          </td>
                          <td>{LABELS_MEIO_PAGAMENTO[p.meio_pagamento] || p.meio_pagamento}</td>
                          <td className="number">{formatCurrency(p.valor_total)}</td>
                          <td className="number">
                            {p.status === 'CONFIRMADO' ? formatCurrency(p.taxa_plataforma) : '—'}
                          </td>
                          <td className="number">
                            {p.status === 'CONFIRMADO' ? (
                              <strong className="yellow">{formatCurrency(p.valor_liquido)}</strong>
                            ) : (
                              '—'
                            )}
                          </td>
                          <td>
                            <StatusBadge status={p.status} />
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
