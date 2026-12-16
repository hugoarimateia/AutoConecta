import React, { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AppShell } from '../../components/AppShell';
import { bookingService } from '../../services/booking.service';
import { Booking, Review } from '../../types';
import { ApiError } from '../../services/api';
import { formatDateOnly, formatDateTime, LABELS_SERVICO } from '../../utils/format';
import { EmptyState, ErrorBanner, LoadingState, SuccessBanner } from '../../components/Feedback';
import { StarIcon } from '../../components/Icons';

const LABELS_NOTA = ['', 'Muito insatisfeito', 'Insatisfeito', 'Regular', 'Muito bom', 'Excelente'];

export function CandidateReviewsPage() {
  const [searchParams] = useSearchParams();
  const preselected = Number(searchParams.get('agendamento') || 0);

  const [eligibleBookings, setEligibleBookings] = useState<Booking[]>([]);
  const [myReviews, setMyReviews] = useState<Review[]>([]);
  const [selectedBookingId, setSelectedBookingId] = useState<number>(preselected);
  const [nota, setNota] = useState(5);
  const [comentario, setComentario] = useState('');

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [bookRes, revRes] = await Promise.all([
        bookingService.list('CONCLUIDO'),
        bookingService.listMyReviews(),
      ]);
      const pending = bookRes.agendamentos.filter((b) => !b.avaliacao_id);
      setEligibleBookings(pending);
      setMyReviews(revRes.avaliacoes);
      if (preselected && pending.some((b) => b.id === preselected)) {
        setSelectedBookingId(preselected);
      } else if (pending.length > 0 && !pending.some((b) => b.id === selectedBookingId)) {
        setSelectedBookingId(pending[0].id);
      }
      setError(null);
    } catch {
      setError('Erro ao carregar avaliações.');
    } finally {
      setLoading(false);
    }
  }, [preselected, selectedBookingId]);

  useEffect(() => {
    load();
  }, [load]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedBookingId) return;
    setSubmitting(true);
    setError(null);
    setSuccess(null);
    try {
      await bookingService.createReview(selectedBookingId, nota, comentario.trim());
      setSuccess('Avaliação enviada com sucesso! A média do instrutor foi recalculada.');
      setComentario('');
      setNota(5);
      await load();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Erro ao enviar avaliação.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AppShell sectionTitle="Avaliações">
      <div className="stack">
        <div>
          <h1>Avaliações</h1>
          <p className="muted" style={{ marginTop: 4 }}>
            RN06: Avalie seus instrutores após a conclusão efetiva de cada aula prática (uma
            avaliação por aula).
          </p>
        </div>

        <ErrorBanner message={error} />
        <SuccessBanner message={success} />

        {loading ? (
          <LoadingState message="Carregando avaliações..." />
        ) : (
          <div className="grid g2">
            <div className="panel stack">
              <h2>Avaliar aula concluída</h2>
              {eligibleBookings.length === 0 ? (
                <EmptyState
                  title="Nenhuma aula pendente de avaliação"
                  description="Todas as suas aulas concluídas já foram avaliadas. Assim que uma nova aula for concluída, ela aparecerá aqui."
                />
              ) : (
                <form onSubmit={handleSubmit} className="stack">
                  <div className="form-group">
                    <label className="form-label" htmlFor="rev-booking">
                      Aula concluída
                    </label>
                    <select
                      id="rev-booking"
                      value={selectedBookingId || ''}
                      onChange={(e) => setSelectedBookingId(Number(e.target.value))}
                      required
                    >
                      {eligibleBookings.map((b) => (
                        <option key={b.id} value={b.id}>
                          Aula #{b.id} — {b.instrutor_nome} ({formatDateTime(b.data_hora)})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="stack-sm">
                    <span className="form-label">Como foi sua experiência?</span>
                    <div className="row" role="radiogroup" aria-label="Nota de 1 a 5 estrelas">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          className={`btn btn-sm ${star <= nota ? '' : 'btn-outline'}`}
                          aria-label={`${star} estrela${star > 1 ? 's' : ''}`}
                          onClick={() => setNota(star)}
                        >
                          <StarIcon filled={star <= nota} /> {star}
                        </button>
                      ))}
                    </div>
                    <small className="yellow">
                      Nota selecionada: <strong>{nota} de 5</strong> — {LABELS_NOTA[nota]}
                    </small>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="rev-comment">
                      Comentário (opcional)
                    </label>
                    <textarea
                      id="rev-comment"
                      placeholder="Conte como foi a didática, pontualidade e clareza das orientações..."
                      value={comentario}
                      onChange={(e) => setComentario(e.target.value)}
                    />
                  </div>

                  <button type="submit" className="btn" disabled={submitting}>
                    {submitting ? 'Enviando...' : 'Enviar avaliação'}
                  </button>
                </form>
              )}
            </div>

            <div className="panel stack">
              <h2>Minhas avaliações enviadas ({myReviews.length})</h2>
              {myReviews.length === 0 ? (
                <p className="muted">Você ainda não enviou avaliações.</p>
              ) : (
                myReviews.map((r) => (
                  <div key={r.id} className="panel-compact stack-sm">
                    <div className="row between">
                      <strong>{r.instrutor_nome}</strong>
                      <span className="chip">{r.nota},0 / 5</span>
                    </div>
                    <small>
                      Aula #{r.agendamento_id} •{' '}
                      {r.tipo_servico ? LABELS_SERVICO[r.tipo_servico] || r.tipo_servico : ''} •{' '}
                      {formatDateOnly(r.criado_em)}
                    </small>
                    <p className="muted">{r.comentario || 'Sem comentário.'}</p>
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
