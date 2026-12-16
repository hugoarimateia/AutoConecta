import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { InstructorCard } from '../types';
import { formatCurrency } from '../utils/format';
import { MapPinIcon } from './Icons';

interface PositionedPin {
  instructor: InstructorCard;
  leftPct: number;
  topPct: number;
  usesRealCoords: boolean;
}

export function DemoMap({ instructors }: { instructors: InstructorCard[] }) {
  const [selectedId, setSelectedId] = useState<number | null>(instructors[0]?.id ?? null);

  const pins = useMemo<PositionedPin[]>(() => {
    const visible = instructors.slice(0, 8);
    const coords = visible
      .map((inst) => ({
        id: inst.id,
        lat: inst.latitude != null ? Number(inst.latitude) : NaN,
        lng: inst.longitude != null ? Number(inst.longitude) : NaN,
      }))
      .filter((c) => Number.isFinite(c.lat) && Number.isFinite(c.lng));

    const lats = coords.map((c) => c.lat);
    const lngs = coords.map((c) => c.lng);
    const minLat = lats.length ? Math.min(...lats) : 0;
    const maxLat = lats.length ? Math.max(...lats) : 0;
    const minLng = lngs.length ? Math.min(...lngs) : 0;
    const maxLng = lngs.length ? Math.max(...lngs) : 0;
    const latSpan = Math.max(maxLat - minLat, 0.015);
    const lngSpan = Math.max(maxLng - minLng, 0.015);

    return visible.map((inst, idx) => {
      const lat = inst.latitude != null ? Number(inst.latitude) : NaN;
      const lng = inst.longitude != null ? Number(inst.longitude) : NaN;
      if (Number.isFinite(lat) && Number.isFinite(lng) && coords.length > 0) {
        const leftPct = 14 + ((lng - minLng) / lngSpan) * 72;
        const topPct = 76 - ((lat - minLat) / latSpan) * 52;
        return {
          instructor: inst,
          leftPct: Math.min(86, Math.max(14, leftPct)),
          topPct: Math.min(78, Math.max(18, topPct)),
          usesRealCoords: true,
        };
      }

      const col = idx % 4;
      const row = Math.floor(idx / 4);
      return {
        instructor: inst,
        leftPct: 18 + col * 21,
        topPct: 26 + row * 34,
        usesRealCoords: false,
      };
    });
  }, [instructors]);

  const selected = instructors.find((i) => i.id === selectedId) || instructors[0] || null;
  const anyReal = pins.some((p) => p.usesRealCoords);

  return (
    <div className="stack-sm">
      <div className="demo-map" role="region" aria-label="Mapa esquemático de instrutores">
        {pins.map(({ instructor, leftPct, topPct }) => {
          const isSelected = selected?.id === instructor.id;
          return (
            <button
              key={instructor.id}
              type="button"
              className={`demo-map-pin ${isSelected ? 'selected' : ''}`}
              style={{ left: `${leftPct}%`, top: `${topPct}%` }}
              onClick={() => setSelectedId(instructor.id)}
              aria-pressed={isSelected}
            >
              {instructor.nome.split(' ')[0]} · {formatCurrency(instructor.preco_hora)}
            </button>
          );
        })}

        <div className="demo-map-badge">
          <MapPinIcon className="ico" />{' '}
          {anyReal
            ? 'Mapa esquemático local · projeção relativa por coordenadas cadastradas'
            : 'Mapa esquemático local · selecione um marcador para pré-visualizar'}
        </div>
      </div>

      {selected && (
        <div className="ac-card row between" style={{ gap: 12 }}>
          <div>
            <strong>{selected.nome}</strong>
            <div className="muted" style={{ fontSize: 13 }}>
              {selected.municipio} – {selected.uf} · {selected.regiao_atuacao}
              {selected.distancia_km !== null ? ` · ~${selected.distancia_km} km` : ''}
            </div>
          </div>
          <Link to={`/candidato/instrutores/${selected.id}`} className="btn btn-sm">
            Ver perfil
          </Link>
        </div>
      )}
    </div>
  );
}
