import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AppShell } from '../../components/AppShell';
import { ErrorState, RefreshingBar } from '../../components/Feedback';
import { WalletIcon } from '../../components/Icons';
import { StatusBadge } from '../../components/StatusBadge';
import { Card, DashboardStat, DataTable, FinanceSkeleton, Select } from '../../components/ui';
import { adminService } from '../../services/admin.service';
import { PaymentItem } from '../../types';
import { formatCurrency, formatDateTime, LABELS_MEIO_PAGAMENTO } from '../../utils/format';

export function AdminPaymentsPage() {
  const [payments, setPayments] = useState<PaymentItem[]>([]);
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<unknown | null>(null);
  const hasLoadedRef = useRef(false);

  const load = useCallback(async () => {
    if (hasLoadedRef.current) setRefreshing(true);
    else setLoading(true);
    try {
      const res = await adminService.listPayments(status || undefined);
      hasLoadedRef.current = true;
      setPayments(res.pagamentos);
      setError(null);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [status]);

  useEffect(() => {
    void load();
  }, [load]);

  const confirmedVolume = payments
    .filter((p) => p.status === 'CONFIRMADO')
    .reduce((sum, p) => sum + Number(p.valor_total || 0), 0);
  const confirmedFees = payments
    .filter((p) => p.status === 'CONFIRMADO')
    .reduce((sum, p) => sum + Number(p.taxa_plataforma || 0), 0);

  return (
    <AppShell sectionTitle="Pagamentos demonstrativos">
      <div className="stack">
        <div className="row between">
          <div>
            <h1>Pagamentos demonstrativos</h1>
            <p className="muted" style={{ marginTop: 4 }}>
              Transações simuladas processadas pelo MockPaymentProvider (RN04).
            </p>
          </div>
          <div style={{ width: 220, maxWidth: '100%' }}>
            <Select
              aria-label="Filtrar pagamentos"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="">Todos os estados</option>
              <option value="AGUARDANDO_CONFIRMACAO">Aguardando confirmação</option>
              <option value="CONFIRMADO">Confirmado</option>
              <option value="RECUSADO">Recusado</option>
              <option value="CANCELADO">Cancelado</option>
              <option value="ESTORNADO">Estornado</option>
            </Select>
          </div>
        </div>

        {refreshing && <RefreshingBar message="Atualizando transações..." />}

        {error && !hasLoadedRef.current ? (
          <ErrorState error={error} onRetry={load} retrying={refreshing} />
        ) : loading ? (
          <FinanceSkeleton statusText="Carregando transações..." />
        ) : (
          <>
            <div className="grid g3">
              <DashboardStat
                label="Transações listadas"
                value={payments.length}
                hint="Filtro atual"
                icon={<WalletIcon />}
              />
              <DashboardStat
                label="Volume confirmado (demo)"
                value={formatCurrency(confirmedVolume)}
                hint="Simulação acadêmica"
                accent
              />
              <DashboardStat
                label="Taxas apuradas (demo)"
                value={formatCurrency(confirmedFees)}
                hint="Sem repasse financeiro real"
              />
            </div>

            <Card>
              <DataTable
                caption="Transações demonstrativas"
                rows={payments}
                rowKey={(p) => p.id}
                searchPlaceholder="Buscar por transação, candidato ou instrutor..."
                searchFilter={(p, q) =>
                  p.transacao_externa_id.toLowerCase().includes(q) ||
                  (p.candidato_nome || '').toLowerCase().includes(q) ||
                  (p.instrutor_nome || '').toLowerCase().includes(q)
                }
                columns={[
                  {
                    key: 'tx',
                    header: 'Transação',
                    render: (p) => (
                      <div>
                        <code style={{ fontSize: 11 }}>{p.transacao_externa_id}</code>
                        <br />
                        <small>Aula #{p.agendamento_id}</small>
                      </div>
                    ),
                  },
                  {
                    key: 'participantes',
                    header: 'Participantes',
                    render: (p) => (
                      <div>
                        {p.candidato_nome}
                        <br />
                        <small>Instrutor: {p.instrutor_nome}</small>
                      </div>
                    ),
                  },
                  {
                    key: 'meio',
                    header: 'Meio',
                    render: (p) => LABELS_MEIO_PAGAMENTO[p.meio_pagamento] || p.meio_pagamento,
                  },
                  {
                    key: 'valores',
                    header: 'Bruto / Taxa / Líquido',
                    render: (p) => (
                      <div className="number">
                        <strong>{formatCurrency(p.valor_total)}</strong>
                        <br />
                        <small>
                          Taxa {formatCurrency(p.taxa_plataforma)} · Líq.{' '}
                          {formatCurrency(p.valor_liquido)}
                        </small>
                      </div>
                    ),
                  },
                  {
                    key: 'status',
                    header: 'Estado',
                    render: (p) => <StatusBadge status={p.status} />,
                  },
                  {
                    key: 'data',
                    header: 'Data',
                    align: 'right',
                    render: (p) => <span className="number">{formatDateTime(p.criado_em)}</span>,
                  },
                ]}
              />
            </Card>
          </>
        )}
      </div>
    </AppShell>
  );
}
