import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AppShell } from '../../components/AppShell';
import { EmptyState, ErrorBanner, ErrorState, RefreshingBar } from '../../components/Feedback';
import { StarIcon } from '../../components/Icons';
import { Badge, Button, Card, FormField, ReviewsSkeleton, Select } from '../../components/ui';
import { useToast } from '../../contexts/ToastContext';
import { ApiError } from '../../services/api';
import { bookingService } from '../../services/booking.service';
import { Booking, Review } from '../../types';
import { formatDateOnly, formatDateTime, LABELS_SERVICO } from '../../utils/format';

const LABELS_NOTA = ['', 'Muito insatisfeito', 'Insatisfeito', 'Regular', 'Muito bom', 'Excelente'];

export function CandidateReviewsPage() {
  const { pushToast } = useToast();
  const [searchParams] = useSearchParams();
  const preselected = Number(searchParams.get('agendamento') || 0);

  const [eligibleBookings, setEligibleBookings] = useState<Booking[]>([]);
  const [myReviews, setMyReviews] = useState<Review[]>([]);
  const [selectedBookingId, setSelectedBookingId] = useState<number>(preselected);
  const [nota, setNota] = useState(5);
  const [comentario, setComentario] = useState('');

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
      const [bookRes, revRes] = await Promise.all([
        bookingService.list('CONCLUIDO'),
        bookingService.listMyReviews(),
      ]);
      hasLoadedRef.current = true;
      const pending = bookRes.agendamentos.filter((b) => !b.avaliacao_id);
      setEligibleBookings(pending);
      setMyReviews(revRes.avaliacoes);
      if (preselected && pending.some((b) => b.id === preselected)) {
        setSelectedBookingId(preselected);
      } else if (pending.length > 0 && !pending.some((b) => b.id === selectedBookingId)) {
        setSelectedBookingId(pending[0].id);
      }
      setLoadError(null);
    } catch (err) {
      setLoadError(err);
    } finally {
      setLoading(false);
      setRefreshing(false);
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
    try {
      await bookingService.createReview(selectedBookingId, nota, comentario.trim());
      pushToast('Avaliação enviada! A média do instrutor foi recalculada.', 'success');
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

        {refreshing && <RefreshingBar message="Atualizando avaliações..." />}

        <ErrorBanner message={error} />

        {loadError && !hasLoadedRef.current ? (
          <ErrorState error={loadError} onRetry={load} retrying={refreshing} />
        ) : loading ? (
          <ReviewsSkeleton statusText="Carregando avaliações..." />
        ) : (
          <div className="grid g2">
            <Card className="stack">
              <h2>Avaliar aula concluída</h2>
              {eligibleBookings.length === 0 ? (
                <EmptyState
                  icon={<StarIcon />}
                  title="Nenhuma aula pendente de avaliação"
                  description="Todas as suas aulas concluídas já foram avaliadas. Assim que uma nova aula for concluída, ela aparecerá aqui."
                  action={
                    <Link to="/candidato/aulas" className="btn btn-outline btn-sm">
                      Ver minhas aulas
                    </Link>
                  }
                />
              ) : (
                <form onSubmit={handleSubmit} className="stack">
                  <FormField id="rev-booking" label="Aula concluída">
                    <Select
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
                    </Select>
                  </FormField>

                  <div className="stack-sm">
                    <span className="form-label">Como foi sua experiência?</span>
                    <div className="row" role="radiogroup" aria-label="Nota de 1 a 5 estrelas">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Button
                          key={star}
                          type="button"
                          size="sm"
                          variant={star <= nota ? 'primary' : 'outline'}
                          aria-label={`${star} estrela${star > 1 ? 's' : ''}`}
                          onClick={() => setNota(star)}
                        >
                          <StarIcon filled={star <= nota} /> {star}
                        </Button>
                      ))}
                    </div>
                    <small className="yellow">
                      Nota selecionada: <strong>{nota} de 5</strong> — {LABELS_NOTA[nota]}
                    </small>
                  </div>

                  <FormField id="rev-comment" label="Comentário (opcional)">
                    <textarea
                      id="rev-comment"
                      placeholder="Conte como foi a didática, pontualidade e clareza das orientações..."
                      value={comentario}
                      onChange={(e) => setComentario(e.target.value)}
                    />
                  </FormField>

                  <Button type="submit" loading={submitting}>
                    {submitting ? 'Enviando...' : 'Enviar avaliação'}
                  </Button>
                </form>
              )}
            </Card>

            <Card className="stack">
              <h2>Minhas avaliações enviadas ({myReviews.length})</h2>
              {myReviews.length === 0 ? (
                <p className="muted">Você ainda não enviou avaliações.</p>
              ) : (
                <div className="stack-sm">
                  {myReviews.map((r) => (
                    <Card key={r.id} elevated className="stack-sm">
                      <div className="row between">
                        <strong>{r.instrutor_nome}</strong>
                        <Badge tone="accent">{r.nota},0 / 5</Badge>
                      </div>
                      <small>
                        Aula #{r.agendamento_id} ·{' '}
                        {r.tipo_servico ? LABELS_SERVICO[r.tipo_servico] || r.tipo_servico : ''} ·{' '}
                        {formatDateOnly(r.criado_em)}
                      </small>
                      <p className="muted">{r.comentario || 'Sem comentário.'}</p>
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
