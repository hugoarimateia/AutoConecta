import React, { useCallback, useEffect, useState } from 'react';
import { AppShell } from '../../components/AppShell';
import { bookingService } from '../../services/booking.service';
import { Booking, ComplaintItem } from '../../types';
import { ApiError } from '../../services/api';
import { formatDateTime } from '../../utils/format';
import { StatusBadge } from '../../components/StatusBadge';
import { EmptyState, ErrorBanner, LoadingState, SuccessBanner } from '../../components/Feedback';

export function CandidateComplaintsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [complaints, setComplaints] = useState<ComplaintItem[]>([]);
  const [agendamentoId, setAgendamentoId] = useState('');
  const [motivo, setMotivo] = useState('');
  const [descricao, setDescricao] = useState('');

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [bookRes, compRes] = await Promise.all([
        bookingService.list(),
        bookingService.listComplaints(),
      ]);
      setBookings(bookRes.agendamentos);
      setComplaints(compRes.denuncias);
      setError(null);
    } catch {
      setError('Erro ao carregar ocorrências.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setSuccess(null);
    try {
      await bookingService.createComplaint({
        agendamento_id: agendamentoId ? Number(agendamentoId) : null,
        motivo: motivo.trim(),
        descricao: descricao.trim(),
      });
      setMotivo('');
      setDescricao('');
      setAgendamentoId('');
      setSuccess('Ocorrência registrada e encaminhada para análise administrativa (US16).');
      await load();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Erro ao registrar ocorrência.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AppShell sectionTitle="Denúncias e ocorrências">
      <div className="stack">
        <div>
          <h1>Denúncias e ocorrências</h1>
          <p className="muted" style={{ marginTop: 4 }}>
            Registre ocorrências relacionadas aos seus atendimentos para análise da administração
            (US16).
          </p>
        </div>

        <ErrorBanner message={error} />
        <SuccessBanner message={success} />

        {loading ? (
          <LoadingState message="Carregando ocorrências..." />
        ) : (
          <div className="grid g2">
            <form onSubmit={handleSubmit} className="panel stack">
              <h2>Nova ocorrência</h2>
              <div className="form-group">
                <label className="form-label" htmlFor="comp-bk">
                  Agendamento relacionado (opcional)
                </label>
                <select
                  id="comp-bk"
                  value={agendamentoId}
                  onChange={(e) => setAgendamentoId(e.target.value)}
                >
                  <option value="">Sem vínculo específico</option>
                  {bookings.map((b) => (
                    <option key={b.id} value={b.id}>
                      Aula #{b.id} — {b.instrutor_nome} ({formatDateTime(b.data_hora)})
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="comp-mot">
                  Motivo *
                </label>
                <input
                  id="comp-mot"
                  type="text"
                  required
                  minLength={5}
                  placeholder="Ex.: Atraso excessivo, ponto de encontro incorreto..."
                  value={motivo}
                  onChange={(e) => setMotivo(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="comp-desc">
                  Descrição detalhada *
                </label>
                <textarea
                  id="comp-desc"
                  required
                  minLength={10}
                  placeholder="Descreva o ocorrido com o máximo de clareza..."
                  value={descricao}
                  onChange={(e) => setDescricao(e.target.value)}
                />
              </div>

              <button type="submit" className="btn" disabled={submitting}>
                {submitting ? 'Registrando...' : 'Registrar ocorrência'}
              </button>
            </form>

            <div className="panel stack">
              <h2>Minhas ocorrências ({complaints.length})</h2>
              {complaints.length === 0 ? (
                <EmptyState
                  title="Nenhuma ocorrência registrada"
                  description="Caso enfrente algum problema em um atendimento, registre no formulário ao lado."
                />
              ) : (
                complaints.map((c) => (
                  <div key={c.id} className="panel-compact stack-sm">
                    <div className="row between">
                      <strong>
                        #D-{String(c.id).padStart(3, '0')} • {c.motivo}
                      </strong>
                      <StatusBadge status={c.status} />
                    </div>
                    <p className="muted" style={{ fontSize: 13 }}>
                      {c.descricao}
                    </p>
                    <small>
                      Registrada em {formatDateTime(c.criado_em)}
                      {c.agendamento_id ? ` • Aula #${c.agendamento_id}` : ''}
                    </small>
                    {c.justificativa_admin && (
                      <div className="note">
                        <strong>Parecer administrativo:</strong> {c.justificativa_admin}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
