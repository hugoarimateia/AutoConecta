import React, { useEffect, useState } from 'react';
import { AppShell } from '../../components/AppShell';
import { adminService } from '../../services/admin.service';
import { Booking } from '../../types';
import { formatCurrency, formatDateTime, LABELS_SERVICO } from '../../utils/format';
import { StatusBadge } from '../../components/StatusBadge';
import { ErrorBanner, LoadingState } from '../../components/Feedback';

export function AdminBookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const res = await adminService.listBookings(status || undefined);
        setBookings(res.agendamentos);
        setError(null);
      } catch {
        setError('Erro ao carregar agendamentos.');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [status]);

  return (
    <AppShell sectionTitle="Agendamentos">
      <div className="stack">
        <div className="row between">
          <div>
            <h1>Agendamentos da plataforma</h1>
            <p className="muted" style={{ marginTop: 4 }}>
              Visão consolidada de todas as aulas registradas no banco de dados.
            </p>
          </div>
          <select
            aria-label="Filtrar agendamentos"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            style={{ width: 220 }}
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

        {loading ? (
          <LoadingState message="Carregando agendamentos..." />
        ) : (
          <div className="panel">
            <div className="table-wrapper" tabIndex={0}>
              <table className="table">
                <thead>
                  <tr>
                    <th scope="col">Aula</th>
                    <th scope="col">Candidato</th>
                    <th scope="col">Instrutor</th>
                    <th scope="col">Data / hora</th>
                    <th scope="col">Valor</th>
                    <th scope="col">Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map((b) => (
                    <tr key={b.id}>
                      <td>
                        <strong>#{b.id}</strong>
                        <br />
                        <small>{LABELS_SERVICO[b.tipo_servico] || b.tipo_servico}</small>
                      </td>
                      <td>{b.candidato_nome}</td>
                      <td>{b.instrutor_nome}</td>
                      <td className="number">{formatDateTime(b.data_hora)}</td>
                      <td className="number">{formatCurrency(b.preco_contratado)}</td>
                      <td>
                        <StatusBadge status={b.status} />
                      </td>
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
