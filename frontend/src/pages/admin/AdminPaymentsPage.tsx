import React, { useEffect, useState } from 'react';
import { AppShell } from '../../components/AppShell';
import { adminService } from '../../services/admin.service';
import { PaymentItem } from '../../types';
import { formatCurrency, formatDateTime, LABELS_MEIO_PAGAMENTO } from '../../utils/format';
import { StatusBadge } from '../../components/StatusBadge';
import { ErrorBanner, LoadingState } from '../../components/Feedback';

export function AdminPaymentsPage() {
  const [payments, setPayments] = useState<PaymentItem[]>([]);
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const res = await adminService.listPayments(status || undefined);
        setPayments(res.pagamentos);
        setError(null);
      } catch {
        setError('Erro ao carregar pagamentos demonstrativos.');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [status]);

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
          <select
            aria-label="Filtrar pagamentos"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            style={{ width: 220 }}
          >
            <option value="">Todos os estados</option>
            <option value="AGUARDANDO_CONFIRMACAO">Aguardando confirmação</option>
            <option value="CONFIRMADO">Confirmado</option>
            <option value="RECUSADO">Recusado</option>
            <option value="CANCELADO">Cancelado</option>
            <option value="ESTORNADO">Estornado</option>
          </select>
        </div>

        <ErrorBanner message={error} />

        {loading ? (
          <LoadingState message="Carregando transações..." />
        ) : (
          <div className="panel">
            <div className="table-wrapper" tabIndex={0}>
              <table className="table">
                <thead>
                  <tr>
                    <th scope="col">Transação</th>
                    <th scope="col">Participantes</th>
                    <th scope="col">Meio</th>
                    <th scope="col">Bruto / Taxa / Líquido</th>
                    <th scope="col">Estado</th>
                    <th scope="col">Data</th>
                  </tr>
                </thead>
                <tbody>
                  {payments.map((p) => (
                    <tr key={p.id}>
                      <td>
                        <code style={{ fontSize: 11 }}>{p.transacao_externa_id}</code>
                        <br />
                        <small>Aula #{p.agendamento_id}</small>
                      </td>
                      <td>
                        {p.candidato_nome}
                        <br />
                        <small>Instrutor: {p.instrutor_nome}</small>
                      </td>
                      <td>{LABELS_MEIO_PAGAMENTO[p.meio_pagamento] || p.meio_pagamento}</td>
                      <td className="number">
                        <strong>{formatCurrency(p.valor_total)}</strong>
                        <br />
                        <small>
                          Taxa {formatCurrency(p.taxa_plataforma)} • Líq.{' '}
                          {formatCurrency(p.valor_liquido)}
                        </small>
                      </td>
                      <td>
                        <StatusBadge status={p.status} />
                      </td>
                      <td className="number">{formatDateTime(p.criado_em)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
