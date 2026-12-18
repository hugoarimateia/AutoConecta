import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AppShell } from '../../components/AppShell';
import { ErrorState, RefreshingBar } from '../../components/Feedback';
import { StatusBadge } from '../../components/StatusBadge';
import { Card, DataTable, Select, TableSkeleton } from '../../components/ui';
import { adminService } from '../../services/admin.service';
import { Booking } from '../../types';
import { formatCurrency, formatDateTime, LABELS_SERVICO } from '../../utils/format';

export function AdminBookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<unknown | null>(null);
  const hasLoadedRef = useRef(false);

  const load = useCallback(async () => {
    if (hasLoadedRef.current) setRefreshing(true);
    else setLoading(true);
    try {
      const res = await adminService.listBookings(status || undefined);
      hasLoadedRef.current = true;
      setBookings(res.agendamentos);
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

  return (
    <AppShell sectionTitle="Agendamentos">
      <div className="stack">
        <div className="row between">
          <div>
            <h1>Agendamentos da plataforma</h1>
            <p className="muted" style={{ marginTop: 4 }}>
              Visão consolidada de todas as aulas registradas na plataforma.
            </p>
          </div>
          <div style={{ width: 220, maxWidth: '100%' }}>
            <Select
              aria-label="Filtrar agendamentos"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="">Todos os estados</option>
              <option value="SOLICITADO">Solicitado</option>
              <option value="CONFIRMADO">Confirmado</option>
              <option value="REAGENDAMENTO_PROPOSTO">Reagendamento proposto</option>
              <option value="CONCLUIDO">Concluído</option>
              <option value="RECUSADO">Recusado</option>
              <option value="CANCELADO">Cancelado</option>
            </Select>
          </div>
        </div>

        {refreshing && <RefreshingBar message="Atualizando agendamentos..." />}

        {error && !hasLoadedRef.current ? (
          <ErrorState error={error} onRetry={load} retrying={refreshing} />
        ) : loading ? (
          <TableSkeleton rows={6} columns={5} statusText="Carregando agendamentos..." />
        ) : (
          <Card>
            <DataTable
              caption="Agendamentos da plataforma"
              rows={bookings}
              rowKey={(b) => b.id}
              searchPlaceholder="Buscar por candidato, instrutor ou serviço..."
              searchFilter={(b, q) =>
                (b.candidato_nome || '').toLowerCase().includes(q) ||
                (b.instrutor_nome || '').toLowerCase().includes(q) ||
                b.tipo_servico.toLowerCase().includes(q) ||
                String(b.id).includes(q)
              }
              columns={[
                {
                  key: 'aula',
                  header: 'Aula',
                  render: (b) => (
                    <div>
                      <strong>#{b.id}</strong>
                      <br />
                      <small>{LABELS_SERVICO[b.tipo_servico] || b.tipo_servico}</small>
                    </div>
                  ),
                },
                { key: 'candidato', header: 'Candidato', render: (b) => b.candidato_nome },
                { key: 'instrutor', header: 'Instrutor', render: (b) => b.instrutor_nome },
                {
                  key: 'data',
                  header: 'Data / hora',
                  render: (b) => <span className="number">{formatDateTime(b.data_hora)}</span>,
                },
                {
                  key: 'valor',
                  header: 'Valor',
                  align: 'right',
                  render: (b) => <span className="number">{formatCurrency(b.preco_contratado)}</span>,
                },
                {
                  key: 'status',
                  header: 'Estado',
                  render: (b) => <StatusBadge status={b.status} />,
                },
              ]}
            />
          </Card>
        )}
      </div>
    </AppShell>
  );
}
