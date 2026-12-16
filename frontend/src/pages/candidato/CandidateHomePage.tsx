import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AppShell } from '../../components/AppShell';
import { useAuth } from '../../contexts/AuthContext';
import { instructorService } from '../../services/instructor.service';
import { bookingService } from '../../services/booking.service';
import { Booking, InstructorCard } from '../../types';
import { formatCurrency, formatDateTime, getInitials, LABELS_SERVICO } from '../../utils/format';
import { DemoMap } from '../../components/DemoMap';
import { StatusBadge } from '../../components/StatusBadge';
import { EmptyState, ErrorBanner, LoadingState } from '../../components/Feedback';
import { MapPinIcon, SearchIcon, StarIcon } from '../../components/Icons';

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

  async function loadData(lat?: number, lng?: number) {
    setLoading(true);
    setError(null);
    try {
      const [instRes, bookRes] = await Promise.all([
        instructorService.search({ ordenar: 'nota_desc', lat, lng }),
        bookingService.list(),
      ]);
      setInstructors(instRes.instrutores);
      setBookings(bookRes.agendamentos);
    } catch {
      setError('Não foi possível carregar os dados iniciais.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  function handleQuickSearch(e: React.FormEvent) {
    e.preventDefault();
    navigate(`/candidato/buscar?q=${encodeURIComponent(quickQuery.trim())}`);
  }

  function handleUseGeolocation() {
    if (!('geolocation' in navigator)) {
      setGeoMsg('Geolocalização não suportada pelo navegador. Utilize a busca manual.');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const next = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        setCoords(next);
        setGeoMsg('Localização do navegador ativada para cálculo aproximado de distância.');
        loadData(next.lat, next.lng);
      },
      () => {
        setGeoMsg('Permissão de localização recusada. A busca manual continua funcionando normalmente.');
      }
    );
  }

  const nextConfirmed = bookings.find((b) => b.status === 'CONFIRMADO');
  const completedCount = bookings.filter((b) => b.status === 'CONCLUIDO').length;
  const pendingReschedule = bookings.filter((b) => b.status === 'REAGENDAMENTO_PROPOSTO').length;

  return (
    <AppShell sectionTitle="Início">
      <div className="stack">
        <div className="row between">
          <div>
            <h1>Olá, {user?.nome.split(' ')[0]}!</h1>
            <p className="muted" style={{ marginTop: 4 }}>
              Encontre instrutores verificados próximos de você em {user?.municipio} – {user?.uf}.
            </p>
          </div>
          <Link to="/candidato/buscar" className="btn">
            <SearchIcon /> Buscar instrutores
          </Link>
        </div>

        <search>
          <form onSubmit={handleQuickSearch} className="row-nowrap">
            <label htmlFor="home-search" className="visually-hidden">
              Buscar instrutor por nome, município ou região
            </label>
            <input
              id="home-search"
              type="search"
              placeholder="Buscar por nome, município ou bairro..."
              value={quickQuery}
              onChange={(e) => setQuickQuery(e.target.value)}
            />
            <button type="submit" className="btn">
              Pesquisar
            </button>
            <button
              type="button"
              className="btn btn-outline"
              onClick={handleUseGeolocation}
              title="Usar localização do navegador"
            >
              <MapPinIcon /> Próximos
            </button>
          </form>
        </search>

        {geoMsg && <small className="yellow">{geoMsg}</small>}
        <ErrorBanner message={error} />

        {loading ? (
          <LoadingState message="Carregando instrutores e resumo das aulas..." />
        ) : (
          <>
            <div className="grid g3">
              <div className="panel">
                <div className="muted">Instrutores aptos</div>
                <div className="metric">{instructors.length}</div>
                <small>Aprovados e com autorização válida (RN01)</small>
              </div>
              <div className="panel">
                <div className="muted">Aulas concluídas</div>
                <div className="metric">{completedCount}</div>
                <small>
                  <Link to="/candidato/progresso">Consultar relatórios internos</Link>
                </small>
              </div>
              <div className="panel">
                <div className="muted">Agendamentos ativos</div>
                <div className="metric">
                  {bookings.filter((b) => ['SOLICITADO', 'CONFIRMADO', 'REAGENDAMENTO_PROPOSTO'].includes(b.status)).length}
                </div>
                <small>
                  {pendingReschedule > 0
                    ? `${pendingReschedule} proposta(s) de reagendamento`
                    : 'Acompanhe em Minhas aulas'}
                </small>
              </div>
            </div>

            <DemoMap instructors={instructors} userCoords={coords} />

            {nextConfirmed && (
              <div className="panel">
                <div className="row between">
                  <div>
                    <div className="eyebrow yellow">Próxima aula confirmada</div>
                    <h2 style={{ marginTop: 4 }}>
                      {LABELS_SERVICO[nextConfirmed.tipo_servico] || nextConfirmed.tipo_servico} com{' '}
                      {nextConfirmed.instrutor_nome}
                    </h2>
                    <small>
                      {formatDateTime(nextConfirmed.data_hora)} • {nextConfirmed.ponto_encontro}
                    </small>
                  </div>
                  <div className="row">
                    <StatusBadge status={nextConfirmed.status} />
                    <Link
                      to={`/candidato/mensagens?agendamento=${nextConfirmed.id}`}
                      className="btn btn-outline btn-sm"
                    >
                      Abrir chat
                    </Link>
                    <Link to="/candidato/aulas" className="btn btn-sm">
                      Detalhes
                    </Link>
                  </div>
                </div>
              </div>
            )}

            <div className="row between section" style={{ marginBottom: 4 }}>
              <h2>Instrutores recomendados</h2>
              <Link to="/candidato/buscar" className="yellow" style={{ fontSize: 13, fontWeight: 700 }}>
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
                  <article key={inst.id} className="panel">
                    <div className="row between" style={{ alignItems: 'flex-start' }}>
                      <div className="row">
                        <span className="avatar">{getInitials(inst.nome)}</span>
                        <div>
                          <strong>{inst.nome}</strong>
                          <div className="row" style={{ gap: 6, marginTop: 3 }}>
                            <span className="yellow row" style={{ gap: 4, fontSize: 12.5 }}>
                              <StarIcon className="ico" filled />{' '}
                              {inst.nota_media > 0 ? inst.nota_media.toFixed(1) : 'Novo'}
                            </span>
                            <small>({inst.total_avaliacoes} avaliações)</small>
                          </div>
                          <small>
                            {inst.municipio} – {inst.uf}
                            {inst.distancia_km !== null ? ` • ~${inst.distancia_km} km` : ''}
                          </small>
                        </div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <strong className="number" style={{ fontSize: 16 }}>
                          {formatCurrency(inst.preco_hora)}
                        </strong>
                        <br />
                        <small>por hora</small>
                      </div>
                    </div>
                    <div className="line" />
                    <div className="row between">
                      <div className="row" style={{ gap: 6 }}>
                        <span className="chip ok">Verificado</span>
                        {inst.cambios.map((c) => (
                          <span key={c} className="chip gray">
                            {c === 'AUTOMATICO' ? 'Automático' : 'Manual'}
                          </span>
                        ))}
                      </div>
                      <Link to={`/candidato/instrutores/${inst.id}`} className="btn btn-sm">
                        Ver perfil ›
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </AppShell>
  );
}
