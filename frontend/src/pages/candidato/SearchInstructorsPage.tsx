import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AppShell } from '../../components/AppShell';
import { DemoMap } from '../../components/DemoMap';
import { EmptyState, ErrorState, RefreshingBar } from '../../components/Feedback';
import { MapPinIcon, SearchIcon, SlidersIcon, StarIcon } from '../../components/Icons';
import {
  Avatar,
  Badge,
  Button,
  Card,
  Drawer,
  FilterChip,
  FormField,
  Input,
  InstructorCardsSkeleton,
  SearchBar,
  Select,
} from '../../components/ui';
import { instructorService } from '../../services/instructor.service';
import { InstructorCard } from '../../types';
import { DIAS_SEMANA, formatCurrency } from '../../utils/format';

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

  const [filtersOpen, setFiltersOpen] = useState(false);
  const [showMap, setShowMap] = useState(false);
  const [instructors, setInstructors] = useState<InstructorCard[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<unknown | null>(null);
  const hasLoadedRef = useRef(false);

  const runSearch = useCallback(
    async (override?: {
      q?: string;
      municipio?: string;
      uf?: string;
      precoMax?: string;
      notaMin?: string;
      cambio?: string;
      diaSemana?: string;
      ordenar?: string;
      coords?: { lat: number; lng: number } | null;
    }) => {
      if (hasLoadedRef.current) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      setError(null);
      const nextCoords = override && 'coords' in override ? override.coords : coords;
      try {
        const res = await instructorService.search({
          q: override?.q ?? q,
          municipio: override?.municipio ?? municipio,
          uf: override?.uf ?? uf,
          precoMax: override?.precoMax ?? precoMax,
          notaMin: override?.notaMin ?? notaMin,
          cambio: override?.cambio ?? cambio,
          diaSemana: override?.diaSemana ?? diaSemana,
          ordenar: override?.ordenar ?? ordenar,
          lat: nextCoords?.lat,
          lng: nextCoords?.lng,
        });
        hasLoadedRef.current = true;
        setInstructors(res.instrutores);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [q, municipio, uf, precoMax, notaMin, cambio, diaSemana, ordenar, coords]
  );

  useEffect(() => {
    runSearch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function clearFilters() {
    setQ('');
    setMunicipio('');
    setUf('');
    setPrecoMax('');
    setNotaMin('');
    setCambio('');
    setDiaSemana('');
    setOrdenar('nota_desc');
    setCoords(null);
    setFiltersOpen(false);
    runSearch({
      q: '',
      municipio: '',
      uf: '',
      precoMax: '',
      notaMin: '',
      cambio: '',
      diaSemana: '',
      ordenar: 'nota_desc',
      coords: null,
    });
  }

  function applyBrowserLocation() {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition((pos) => {
      const next = { lat: pos.coords.latitude, lng: pos.coords.longitude };
      setCoords(next);
      runSearch({ coords: next });
    });
  }

  const activeChips = useMemo(() => {
    const chips: Array<{ key: string; label: string; remove: () => void }> = [];
    if (municipio.trim()) {
      chips.push({
        key: 'mun',
        label: `Município: ${municipio}`,
        remove: () => {
          setMunicipio('');
          runSearch({ municipio: '' });
        },
      });
    }
    if (uf.trim()) {
      chips.push({
        key: 'uf',
        label: `UF: ${uf}`,
        remove: () => {
          setUf('');
          runSearch({ uf: '' });
        },
      });
    }
    if (precoMax) {
      chips.push({
        key: 'preco',
        label: `Até R$ ${precoMax}/h`,
        remove: () => {
          setPrecoMax('');
          runSearch({ precoMax: '' });
        },
      });
    }
    if (notaMin) {
      chips.push({
        key: 'nota',
        label: `Nota ≥ ${notaMin}`,
        remove: () => {
          setNotaMin('');
          runSearch({ notaMin: '' });
        },
      });
    }
    if (cambio) {
      chips.push({
        key: 'cambio',
        label: cambio === 'AUTOMATICO' ? 'Câmbio Automático' : 'Câmbio Manual',
        remove: () => {
          setCambio('');
          runSearch({ cambio: '' });
        },
      });
    }
    if (diaSemana) {
      chips.push({
        key: 'dia',
        label: `Dia: ${DIAS_SEMANA[Number(diaSemana)] || diaSemana}`,
        remove: () => {
          setDiaSemana('');
          runSearch({ diaSemana: '' });
        },
      });
    }
    return chips;
  }, [municipio, uf, precoMax, notaMin, cambio, diaSemana, runSearch]);

  return (
    <AppShell sectionTitle="Buscar instrutores">
      <div className="stack">
        <div className="row between">
          <div>
            <h1>Buscar instrutores</h1>
            <p className="muted" style={{ marginTop: 4 }}>
              Somente instrutores aprovados e com autorização vigente são exibidos (RN01).
            </p>
          </div>
          <div className="row">
            <Button
              variant={showMap ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setShowMap((v) => !v)}
            >
              <MapPinIcon />
              <span>{showMap ? 'Ocultar mapa' : 'Ver mapa esquemático'}</span>
            </Button>
            <Button variant="outline" size="sm" onClick={applyBrowserLocation}>
              Ordenar por proximidade
            </Button>
          </div>
        </div>

        <search className="ac-card stack-sm">
          <SearchBar
            value={q}
            onChange={setQ}
            onSubmit={(e) => {
              e.preventDefault();
              runSearch();
            }}
            label="Pesquisar instrutores"
            placeholder="Nome, município ou bairro de atendimento..."
            submitLabel="Buscar"
            extraActions={
              <Button
                variant="outline"
                onClick={() => setFiltersOpen(true)}
                aria-expanded={filtersOpen}
                aria-controls="search-filters-drawer"
              >
                <SlidersIcon />
                <span>Filtros{activeChips.length > 0 ? ` (${activeChips.length})` : ''}</span>
              </Button>
            }
          />

          <div className="row between" style={{ gap: 8 }}>
            <div className="row" style={{ gap: 6 }}>
              {activeChips.map((chip) => (
                <FilterChip key={chip.key} label={chip.label} onRemove={chip.remove} />
              ))}
              {activeChips.length > 0 && (
                <Button variant="ghost" size="sm" onClick={clearFilters}>
                  Limpar todos
                </Button>
              )}
            </div>
            <small>{instructors.length} instrutor(es) encontrado(s)</small>
          </div>
        </search>

        {showMap && instructors.length > 0 && <DemoMap instructors={instructors} />}

        {refreshing && <RefreshingBar message="Atualizando resultados..." />}

        {error ? (
          <ErrorState error={error} onRetry={() => runSearch()} retrying={refreshing} />
        ) : loading ? (
          <InstructorCardsSkeleton count={4} statusText="Buscando instrutores verificados..." />
        ) : instructors.length === 0 ? (
          <EmptyState
            icon={<SearchIcon />}
            title="Nenhum instrutor encontrado"
            description="Ajuste o termo de busca ou remova alguns filtros aplicados."
            action={
              <Button variant="outline" onClick={clearFilters}>
                Limpar filtros
              </Button>
            }
          />
        ) : (
          <div className="grid g2">
            {instructors.map((inst) => (
              <Card key={inst.id} interactive className="stack-sm">
                <div className="row between" style={{ alignItems: 'flex-start' }}>
                  <div className="row">
                    <Avatar name={inst.nome} />
                    <div>
                      <h2 style={{ fontSize: '1.05rem' }}>{inst.nome}</h2>
                      <small>
                        {inst.municipio} – {inst.uf} · {inst.regiao_atuacao}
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
                  <Badge tone="success">Perfil verificado</Badge>
                  <Badge tone="neutral">
                    <StarIcon filled />{' '}
                    {inst.nota_media > 0 ? `${inst.nota_media.toFixed(1)} (${inst.total_avaliacoes})` : 'Sem avaliações'}
                  </Badge>
                  {inst.cambios.map((c) => (
                    <Badge key={c} tone="neutral">
                      {c === 'AUTOMATICO' ? 'Automático' : 'Manual'}
                    </Badge>
                  ))}
                  {Boolean(inst.atende_sem_veiculo) && (
                    <Badge tone="neutral">Atende no veículo do aluno</Badge>
                  )}
                  {inst.distancia_km !== null && (
                    <Badge tone="info">~{inst.distancia_km} km</Badge>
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
              </Card>
            ))}
          </div>
        )}

        <Drawer
          id="search-filters-drawer"
          open={filtersOpen}
          title="Filtros de busca"
          side="right"
          onClose={() => setFiltersOpen(false)}
        >
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setFiltersOpen(false);
              runSearch();
            }}
            className="stack"
          >
            <div className="grid g2">
              <FormField id="f-mun" label="Município">
                <Input
                  id="f-mun"
                  type="text"
                  placeholder="Ex.: Patos"
                  value={municipio}
                  onChange={(e) => setMunicipio(e.target.value)}
                />
              </FormField>

              <FormField id="f-uf" label="UF">
                <Input
                  id="f-uf"
                  type="text"
                  maxLength={2}
                  placeholder="PB"
                  value={uf}
                  onChange={(e) => setUf(e.target.value.toUpperCase())}
                />
              </FormField>
            </div>

            <div className="grid g2">
              <FormField id="f-preco" label="Preço máximo (R$/h)">
                <Input
                  id="f-preco"
                  type="number"
                  min={20}
                  max={1000}
                  placeholder="Ex.: 95"
                  value={precoMax}
                  onChange={(e) => setPrecoMax(e.target.value)}
                />
              </FormField>

              <FormField id="f-nota" label="Avaliação mínima">
                <Select id="f-nota" value={notaMin} onChange={(e) => setNotaMin(e.target.value)}>
                  <option value="">Qualquer nota</option>
                  <option value="4.5">4,5 ou mais</option>
                  <option value="4.0">4,0 ou mais</option>
                  <option value="3.5">3,5 ou mais</option>
                </Select>
              </FormField>
            </div>

            <FormField id="f-cambio" label="Tipo de câmbio">
              <Select id="f-cambio" value={cambio} onChange={(e) => setCambio(e.target.value)}>
                <option value="">Qualquer câmbio</option>
                <option value="MANUAL">Manual</option>
                <option value="AUTOMATICO">Automático</option>
              </Select>
            </FormField>

            <FormField id="f-dia" label="Dia da semana">
              <Select id="f-dia" value={diaSemana} onChange={(e) => setDiaSemana(e.target.value)}>
                <option value="">Qualquer dia</option>
                {DIAS_SEMANA.map((label, idx) => (
                  <option key={label} value={String(idx)}>
                    {label}
                  </option>
                ))}
              </Select>
            </FormField>

            <FormField id="f-ord" label="Ordenar por">
              <Select id="f-ord" value={ordenar} onChange={(e) => setOrdenar(e.target.value)}>
                <option value="nota_desc">Melhor avaliação</option>
                <option value="preco_asc">Menor preço</option>
                <option value="preco_desc">Maior preço</option>
              </Select>
            </FormField>

            <div className="row between" style={{ paddingTop: 8 }}>
              <Button type="button" variant="outline" onClick={clearFilters}>
                Limpar filtros
              </Button>
              <Button type="submit">Aplicar filtros</Button>
            </div>
          </form>
        </Drawer>
      </div>
    </AppShell>
  );
}
