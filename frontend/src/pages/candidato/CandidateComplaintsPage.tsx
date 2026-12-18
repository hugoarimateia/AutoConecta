import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AppShell } from '../../components/AppShell';
import { EmptyState, ErrorBanner, ErrorState, RefreshingBar } from '../../components/Feedback';
import { AlertIcon } from '../../components/Icons';
import { StatusBadge } from '../../components/StatusBadge';
import { BookingListSkeleton, Button, Card, FormField, Input, Select } from '../../components/ui';
import { useToast } from '../../contexts/ToastContext';
import { ApiError } from '../../services/api';
import { bookingService } from '../../services/booking.service';
import { Booking, ComplaintItem } from '../../types';
import { formatDateTime } from '../../utils/format';

export function CandidateComplaintsPage() {
  const { pushToast } = useToast();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [complaints, setComplaints] = useState<ComplaintItem[]>([]);
  const [agendamentoId, setAgendamentoId] = useState('');
  const [motivo, setMotivo] = useState('');
  const [descricao, setDescricao] = useState('');

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [loadError, setLoadError] = useState<unknown | null>(null);
  const [error, setError] = useState<string | null>(null);
  const hasLoadedRef = useRef(false);

  const load = useCallback(async () => {
    if (hasLoadedRef.current) setRefreshing(true);
    else setLoading(true);
    try {
      const [bookRes, compRes] = await Promise.all([
        bookingService.list(),
        bookingService.listComplaints(),
      ]);
      hasLoadedRef.current = true;
      setBookings(bookRes.agendamentos);
      setComplaints(compRes.denuncias);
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

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await bookingService.createComplaint({
        agendamento_id: agendamentoId ? Number(agendamentoId) : null,
        motivo: motivo.trim(),
        descricao: descricao.trim(),
      });
      setMotivo('');
      setDescricao('');
      setAgendamentoId('');
      pushToast('Ocorrência registrada e encaminhada para análise administrativa.', 'success');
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

        {refreshing && <RefreshingBar message="Atualizando ocorrências..." />}

        <ErrorBanner message={error} />

        {loadError && !hasLoadedRef.current ? (
          <ErrorState error={loadError} onRetry={load} retrying={refreshing} />
        ) : loading ? (
          <BookingListSkeleton count={2} statusText="Carregando ocorrências..." />
        ) : (
          <div className="grid g2">
            <Card>
              <form onSubmit={handleSubmit} className="stack">
                <h2>Nova ocorrência</h2>
                <FormField id="comp-bk" label="Agendamento relacionado (opcional)">
                  <Select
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
                  </Select>
                </FormField>

                <FormField id="comp-mot" label="Motivo" required>
                  <Input
                    id="comp-mot"
                    type="text"
                    required
                    minLength={5}
                    placeholder="Ex.: Atraso excessivo, ponto de encontro incorreto..."
                    value={motivo}
                    onChange={(e) => setMotivo(e.target.value)}
                  />
                </FormField>

                <FormField id="comp-desc" label="Descrição detalhada" required>
                  <textarea
                    id="comp-desc"
                    required
                    minLength={10}
                    placeholder="Descreva o ocorrido com o máximo de clareza..."
                    value={descricao}
                    onChange={(e) => setDescricao(e.target.value)}
                  />
                </FormField>

                <Button type="submit" loading={submitting}>
                  {submitting ? 'Registrando...' : 'Registrar ocorrência'}
                </Button>
              </form>
            </Card>

            <Card className="stack">
              <h2>Minhas ocorrências ({complaints.length})</h2>
              {complaints.length === 0 ? (
                <EmptyState
                  icon={<AlertIcon />}
                  compact
                  title="Nenhuma ocorrência registrada"
                  description="Caso enfrente algum problema em um atendimento, registre no formulário ao lado."
                />
              ) : (
                <div className="stack-sm">
                  {complaints.map((c) => (
                    <Card key={c.id} elevated className="stack-sm">
                      <div className="row between">
                        <strong>
                          #D-{String(c.id).padStart(3, '0')} · {c.motivo}
                        </strong>
                        <StatusBadge status={c.status} />
                      </div>
                      <p className="muted" style={{ fontSize: 13 }}>
                        {c.descricao}
                      </p>
                      <small>
                        Registrada em {formatDateTime(c.criado_em)}
                        {c.agendamento_id ? ` · Aula #${c.agendamento_id}` : ''}
                      </small>
                      {c.justificativa_admin && (
                        <div className="note">
                          <strong>Parecer administrativo:</strong> {c.justificativa_admin}
                        </div>
                      )}
                    </Card>
                  ))}
                </div>
              )}
            </Card>
          </div>
        )}
      </div>
    </AppShell>
  );
}
