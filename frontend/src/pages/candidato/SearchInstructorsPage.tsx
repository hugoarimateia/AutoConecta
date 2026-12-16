import React, { useCallback, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AppShell } from '../../components/AppShell';
import { instructorService } from '../../services/instructor.service';
import { InstructorCard } from '../../types';
import { DIAS_SEMANA, formatCurrency, getInitials } from '../../utils/format';
import { EmptyState, ErrorBanner, LoadingState } from '../../components/Feedback';
import { MapPinIcon, StarIcon } from '../../components/Icons';

export function SearchInstructorsPage() {
  const [searchParams] = useSearchParams();

  const [q, setQ] = useState(searchParams.get('q') || '');
  const [municipio, setMunicipio] = useState('');
  const [uf, setUf] = useState('');
  const [precoMax, setPrecoMax] = useState('');
  const [notaMin, setNotaMin] = useState('');
  const [cambio, setCambio] = useState('');
  const [diaSemana, setDiaSemana] = useState('');
  const [ordenar, setOrdenar] = useState('nota_desc');
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);

  const [instructors, setInstructors] = useState<InstructorCard[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchResults = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await instructorService.search({
        q,
        municipio,
        uf,
        precoMax,
        notaMin,
        cambio,
        diaSemana,
        ordenar,
        lat: coords?.lat,
        lng: coords?.lng,
      });
      setInstructors(res.instrutores);
    } catch {
      setError('Erro ao consultar instrutores disponíveis.');
    } finally {
      setLoading(false);
    }
  }, [q, municipio, uf, precoMax, notaMin, cambio, diaSemana, ordenar, coords]);

  useEffect(() => {
    fetchResults();
  }, [fetchResults]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    fetchResults();
  }

  function clearFilters() {
    setQ('');
    setMunicipio('');
    setUf('');
    setPrecoMax('');
    setNotaMin('');
    setCambio('');
    setDiaSemana('');
    setOrdenar('nota_desc');
  }

  function requestGeo() {
    if (!('geolocation' in navigator)) return;
    navigator.geolocation.getCurrentPosition((pos) => {
      setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
    });
  }

  return (
    <AppShell sectionTitle="Buscar instrutores">
      <div className="stack">
        <div className="row between">
          <div>
            <h1>Buscar instrutores</h1>
            <p className="muted" style={{ marginTop: 4 }}>
              Somente profissionais aprovados e com autorização válida são exibidos (RN01).
            </p>
          </div>
          <button type="button" className="btn btn-outline btn-sm" onClick={requestGeo}>
            <MapPinIcon /> {coords ? 'Localização ativa' : 'Calcular distância aproximada'}
          </button>
        </div>

        <search>
          <form onSubmit={handleSubmit} className="panel stack">
            <div className="grid g4">
              <div className="form-group">
                <label className="form-label" htmlFor="f-q">
                  Nome ou região
                </label>
                <input
                  id="f-q"
                  type="search"
                  placeholder="Ex.: Carlos, Centro..."
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="f-mun">
                  Município
                </label>
                <input
                  id="f-mun"
                  type="text"
                  placeholder="Ex.: Patos, Campina Grande"
                  value={municipio}
                  onChange={(e) => setMunicipio(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="f-uf">
                  UF
                </label>
                <input
                  id="f-uf"
                  type="text"
                  maxLength={2}
                  placeholder="PB"
                  value={uf}
                  onChange={(e) => setUf(e.target.value.toUpperCase())}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="f-cambio">
                  Câmbio
                </label>
                <select id="f-cambio" value={cambio} onChange={(e) => setCambio(e.target.value)}>
                  <option value="">Todos</option>
                  <option value="MANUAL">Manual</option>
                  <option value="AUTOMATICO">Automático</option>
                </select>
              </div>
            </div>

            <div className="grid g4">
              <div className="form-group">
                <label className="form-label" htmlFor="f-preco">
                  Preço máximo (R$/h)
                </label>
                <input
                  id="f-preco"
                  type="number"
                  min={20}
                  max={500}
                  placeholder="Ex.: 90"
                  value={precoMax}
                  onChange={(e) => setPrecoMax(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="f-nota">
                  Nota mínima
                </label>
                <select id="f-nota" value={notaMin} onChange={(e) => setNotaMin(e.target.value)}>
                  <option value="">Qualquer nota</option>
                  <option value="4.5">4,5 ou mais</option>
                  <option value="4">4,0 ou mais</option>
                  <option value="3">3,0 ou mais</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="f-dia">
                  Disponibilidade (dia)
                </label>
                <select id="f-dia" value={diaSemana} onChange={(e) => setDiaSemana(e.target.value)}>
                  <option value="">Qualquer dia</option>
                  {DIAS_SEMANA.map((label, idx) => (
                    <option key={label} value={String(idx)}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="f-ord">
                  Ordenar por
                </label>
                <select id="f-ord" value={ordenar} onChange={(e) => setOrdenar(e.target.value)}>
                  <option value="nota_desc">Melhor avaliação</option>
                  <option value="preco_asc">Menor preço</option>
                  <option value="preco_desc">Maior preço</option>
                </select>
              </div>
            </div>

            <div className="row">
              <button type="submit" className="btn">
                Aplicar filtros
              </button>
              <button type="button" className="btn btn-outline" onClick={clearFilters}>
                Limpar filtros
              </button>
              <span className="muted" style={{ fontSize: 12.5 }}>
                {instructors.length} resultado(s) encontrado(s)
              </span>
            </div>
          </form>
        </search>

        <ErrorBanner message={error} />

        {loading ? (
          <LoadingState message="Buscando instrutores verificados..." />
        ) : instructors.length === 0 ? (
          <EmptyState
            title="Nenhum instrutor encontrado"
            description="Tente ajustar o município, preço máximo, tipo de câmbio ou dia da semana."
            action={
              <button type="button" className="btn btn-outline" onClick={clearFilters}>
                Limpar filtros
              </button>
            }
          />
        ) : (
          <div className="grid g2">
            {instructors.map((inst) => (
              <article key={inst.id} className="panel stack-sm">
                <div className="row between" style={{ alignItems: 'flex-start' }}>
                  <div className="row">
                    <span className="avatar">{getInitials(inst.nome)}</span>
                    <div>
                      <h2 style={{ fontSize: '1.05rem' }}>{inst.nome}</h2>
                      <small>
                        {inst.municipio} – {inst.uf} • {inst.regiao_atuacao}
                      </small>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div className="number" style={{ fontWeight: 700, fontSize: 17 }}>
                      {formatCurrency(inst.preco_hora)}
                    </div>
                    <small>por hora</small>
                  </div>
                </div>

                {inst.bio && (
                  <p className="muted" style={{ fontSize: 13 }}>
                    {inst.bio}
                  </p>
                )}

                <div className="row" style={{ gap: 6 }}>
                  <span className="chip ok">Perfil verificado</span>
                  <span className="chip">
                    <StarIcon className="ico" filled />{' '}
                    {inst.nota_media > 0 ? `${inst.nota_media.toFixed(1)} (${inst.total_avaliacoes})` : 'Sem avaliações'}
                  </span>
                  {inst.cambios.map((c) => (
                    <span key={c} className="chip gray">
                      {c === 'AUTOMATICO' ? 'Automático' : 'Manual'}
                    </span>
                  ))}
                  {Boolean(inst.atende_sem_veiculo) && (
                    <span className="chip gray">Atende no veículo do aluno</span>
                  )}
                  {inst.distancia_km !== null && (
                    <span className="chip gray">~{inst.distancia_km} km</span>
                  )}
                </div>

                {inst.veiculos_resumo && <small>Veículos: {inst.veiculos_resumo}</small>}

                <div className="line" />
                <div className="row between">
                  <small>{inst.total_horarios} janelas semanais configuradas</small>
                  <div className="row" style={{ gap: 8 }}>
                    <Link to={`/candidato/instrutores/${inst.id}`} className="btn btn-outline btn-sm">
                      Ver perfil
                    </Link>
                    <Link to={`/candidato/agendar/${inst.id}`} className="btn btn-sm">
                      Agendar aula
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
}
