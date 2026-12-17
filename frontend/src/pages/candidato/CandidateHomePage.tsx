import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AppShell } from '../../components/AppShell';
import { EmptyState, ErrorBanner, LoadingState } from '../../components/Feedback';
import { CalendarIcon, DocumentIcon, MapPinIcon, SearchIcon, StarIcon } from '../../components/Icons';
import { StatusBadge } from '../../components/StatusBadge';
import { Avatar, Badge, Button, Card, DashboardStat, SearchBar } from '../../components/ui';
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
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const [instRes, bookRes] = await Promise.all([
          instructorService.search({
            ordenar: 'nota_desc',
            lat: coords?.lat,
            lng: coords?.lng,
          }),
          bookingService.list(),
        ]);
        setInstructors(instRes.instrutores);
        setBookings(bookRes.agendamentos);
        setError(null);
      } catch {
        setError('Não foi possível carregar sua tela inicial.');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [coords]);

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
            <Button variant="outline" size="sm" onClick={requestBrowserLocation}>
              <MapPinIcon />
              <span>Usar localização</span>
            </Button>
          </div>

          <SearchBar
            value={quickQuery}
            onChange={setQuickQuery}
            onSubmit={handleQuickSearch}
            label="Pesquisar instrutor por nome, município ou região"
            placeholder="Busque por nome, município ou região de atuação..."
            submitLabel="Buscar"
          />

          {geoMsg && <small>{geoMsg}</small>}
        </Card>

        <ErrorBanner message={error} />

        {loading ? (
          <LoadingState message="Carregando aulas e recomendações..." />
        ) : (
          <>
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

            {nextConfirmed && (
              <Card className="stack-sm" style={{ borderLeft: '4px solid var(--accent)' }}>
                <div className="eyebrow yellow">Próximo compromisso</div>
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
                    <StatusBadge status={nextConfirmed.status} />
                    {(nextConfirmed.status === 'CONFIRMADO' || nextConfirmed.status === 'CONCLUIDO') && (
                      <Link
                        to={`/candidato/mensagens?agendamento=${nextConfirmed.id}`}
                        className="btn btn-outline btn-sm"
                      >
                        Abrir chat
                      </Link>
                    )}
                    <Link to="/candidato/aulas" className="btn btn-sm">
                      Detalhes
                    </Link>
                  </div>
                </div>
              </Card>
            )}

            <section className="stack">
              <div className="row between">
                <h2>Instrutores recomendados</h2>
                <Link to="/candidato/buscar" className="btn btn-ghost btn-sm">
                  Ver todos ›
                </Link>
              </div>

              {instructors.length === 0 ? (
                <EmptyState
                  title="Nenhum instrutor disponível no momento"
                  description="Ainda não há instrutores aprovados com autorização válida."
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
