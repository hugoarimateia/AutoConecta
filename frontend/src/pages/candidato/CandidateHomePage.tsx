import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AppShell } from '../../components/AppShell';
import { EmptyState, ErrorState, RefreshingBar } from '../../components/Feedback';
import { CalendarIcon, DocumentIcon, MapPinIcon, SearchIcon, StarIcon } from '../../components/Icons';
import { StatusBadge } from '../../components/StatusBadge';
import { Avatar, Badge, Button, Card, DashboardSkeleton, DashboardStat, SearchBar } from '../../components/ui';
import { useAuth } from '../../contexts/AuthContext';
import { bookingService } from '../../services/booking.service';
import { instructorService } from '../../services/instructor.service';
import { Booking, InstructorCard } from '../../types';
import { formatCurrency, formatDateTime, LABELS_OBJETIVO, LABELS_SERVICO } from '../../utils/format';

export function CandidateHomePage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [quickQuery, setQuickQuery] = useState('');
  const [instructors, setInstructors] = useState<InstructorCard[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [geoMsg, setGeoMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<unknown | null>(null);
  const hasLoadedRef = useRef(false);

  const load = useCallback(async () => {
    if (hasLoadedRef.current) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    try {
      const [instRes, bookRes] = await Promise.all([
        instructorService.search({
          ordenar: 'nota_desc',
          lat: coords?.lat,
          lng: coords?.lng,
        }),
        bookingService.list(),
      ]);
      hasLoadedRef.current = true;
      setInstructors(instRes.instrutores);
      setBookings(bookRes.agendamentos);
      setError(null);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [coords]);

  useEffect(() => {
    void load();
  }, [load]);

  function handleQuickSearch(e: React.FormEvent) {
    e.preventDefault();
    navigate(`/candidato/buscar?q=${encodeURIComponent(quickQuery.trim())}`);
  }

  function requestBrowserLocation() {
    if (!navigator.geolocation) {
      setGeoMsg('Geolocalização não suportada neste navegador.');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setGeoMsg('Localização aplicada para estimar distâncias aproximadas.');
      },
      () => {
        setGeoMsg('Permissão de localização recusada. Exibindo todos os municípios.');
      }
    );
  }

  const nextConfirmed = bookings.find(
    (b) => b.status === 'CONFIRMADO' || b.status === 'SOLICITADO'
  );
  const completedCount = bookings.filter((b) => b.status === 'CONCLUIDO').length;
  const activeCount = bookings.filter((b) =>
    ['SOLICITADO', 'CONFIRMADO', 'REAGENDAMENTO_PROPOSTO'].includes(b.status)
  ).length;

  return (
    <AppShell sectionTitle="Início do candidato">
      <div className="stack-lg">
        <Card elevated className="stack">
          <div className="row between" style={{ alignItems: 'flex-start' }}>
            <div className="stack-sm">
              <div className="eyebrow yellow">Painel do Candidato</div>
              <h1>Olá, {user?.nome?.split(' ')[0]}!</h1>
              <p className="muted">
                {user?.objetivo ? LABELS_OBJETIVO[user.objetivo] || user.objetivo : 'Formação prática'}
                {' · '}Categoria {user?.categoria || 'B'}
                {' · '}
                {user?.municipio} – {user?.uf}
              </p>
            </div>
            <div className="row" style={{ gap: 8 }}>
              <Button variant="outline" size="sm" onClick={requestBrowserLocation}>
                <MapPinIcon />
                <span>Usar localização</span>
              </Button>
              <Link to="/candidato/aulas" className="btn btn-sm">
                Minhas aulas
              </Link>
            </div>
          </div>

          <SearchBar
            value={quickQuery}
            onChange={setQuickQuery}
            onSubmit={handleQuickSearch}
            label="Pesquisar instrutor por nome, município ou região"
            placeholder="Busque por nome, município ou região de atuação..."
            submitLabel="Buscar"
          />

          <div className="row between">
            {geoMsg ? <small>{geoMsg}</small> : <span />}
            {refreshing && <RefreshingBar message="Atualizando recomendações..." />}
          </div>
        </Card>

        {error && !hasLoadedRef.current ? (
          <ErrorState error={error} onRetry={load} retrying={refreshing} />
        ) : loading ? (
          <DashboardSkeleton variant="candidato" statusText="Carregando aulas e recomendações..." />
        ) : (
          <>
            {Boolean(error) && <ErrorState error={error} onRetry={load} retrying={refreshing} />}

            {nextConfirmed ? (
              <Card className="stack-sm ac-reveal" style={{ borderLeft: '4px solid var(--accent)' }}>
                <div className="row between">
                  <div className="eyebrow yellow">Próximo compromisso</div>
                  <StatusBadge status={nextConfirmed.status} />
                </div>
                <div className="row between">
                  <div className="stack-sm" style={{ gap: 4 }}>
                    <strong style={{ fontSize: '1.05rem' }}>
                      {LABELS_SERVICO[nextConfirmed.tipo_servico] || nextConfirmed.tipo_servico} com{' '}
                      {nextConfirmed.instrutor_nome}
                    </strong>
                    <small>
                      {formatDateTime(nextConfirmed.data_hora)} · {nextConfirmed.ponto_encontro}
                    </small>
                  </div>
                  <div className="row">
                    {(nextConfirmed.status === 'CONFIRMADO' || nextConfirmed.status === 'CONCLUIDO') && (
                      <Link
                        to={`/candidato/mensagens?agendamento=${nextConfirmed.id}`}
                        className="btn btn-outline btn-sm"
                      >
                        Abrir chat
                      </Link>
                    )}
                    <Link to="/candidato/aulas" className="btn btn-sm">
                      Gerenciar aula
                    </Link>
                  </div>
                </div>
              </Card>
            ) : (
              <Card className="row between ac-reveal" style={{ borderLeft: '4px solid var(--border-strong)' }}>
                <div className="stack-sm" style={{ gap: 2 }}>
                  <strong>Nenhuma aula marcada no momento</strong>
                  <small>Explore os instrutores aprovados para agendar seu próximo horário.</small>
                </div>
                <Link to="/candidato/buscar" className="btn btn-sm">
                  Buscar instrutores
                </Link>
              </Card>
            )}

            <div className="grid g3">
              <DashboardStat
                label="Aulas ativas"
                value={activeCount}
                hint="Solicitadas ou confirmadas"
                icon={<CalendarIcon />}
                accent
              />
              <DashboardStat
                label="Aulas concluídas"
                value={completedCount}
                hint="Com histórico registrado"
                icon={<DocumentIcon />}
              />
              <DashboardStat
                label="Instrutores validados"
                value={instructors.length}
                hint="Aptos na plataforma (RN01)"
                icon={<SearchIcon />}
              />
            </div>

            <section className="stack">
              <div className="row between">
                <h2>Instrutores recomendados</h2>
                <Link to="/candidato/buscar" className="btn btn-ghost btn-sm">
                  Ver todos ›
                </Link>
              </div>

              {instructors.length === 0 ? (
                <EmptyState
                  icon={<SearchIcon />}
                  title="Nenhum instrutor disponível no momento"
                  description="Ainda não há instrutores aprovados com autorização válida."
                  action={
                    <Link to="/candidato/buscar" className="btn btn-outline btn-sm">
                      Ir para busca detalhada
                    </Link>
                  }
                />
              ) : (
                <div className="grid g2">
                  {instructors.slice(0, 4).map((inst) => (
                    <Card key={inst.id} interactive className="stack-sm">
                      <div className="row between" style={{ alignItems: 'flex-start' }}>
                        <div className="row">
                          <Avatar name={inst.nome} />
                          <div>
                            <strong>{inst.nome}</strong>
                            <div className="row" style={{ gap: 6, marginTop: 2 }}>
                              <span className="yellow row" style={{ gap: 4, fontSize: 12.5 }}>
                                <StarIcon filled />{' '}
                                {inst.nota_media > 0 ? inst.nota_media.toFixed(1) : 'Novo'}
                              </span>
                              <small>({inst.total_avaliacoes} avaliações)</small>
                            </div>
                            <small>
                              {inst.municipio} – {inst.uf}
                              {inst.distancia_km !== null ? ` · ~${inst.distancia_km} km` : ''}
                            </small>
                          </div>
                        </div>

                        <div style={{ textAlign: 'right' }}>
                          <strong className="number" style={{ fontSize: 17 }}>
                            {formatCurrency(inst.preco_hora)}
                          </strong>
                          <br />
                          <small>por hora</small>
                        </div>
                      </div>

                      <div className="line" />

                      <div className="row between">
                        <div className="row" style={{ gap: 6 }}>
                          <Badge tone="success">Verificado</Badge>
                          {inst.cambios.map((c) => (
                            <Badge key={c} tone="neutral">
                              {c === 'AUTOMATICO' ? 'Automático' : 'Manual'}
                            </Badge>
                          ))}
                        </div>
                        <Link to={`/candidato/instrutores/${inst.id}`} className="btn btn-sm">
                          Ver perfil
                        </Link>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </section>
          </>
        )}
      </div>
    </AppShell>
  );
}
