import React from 'react';
import { useNavigate } from 'react-router-dom';
import { InstructorCard } from '../types';

export function DemoMap({
  instructors,
  userCoords,
}: {
  instructors: InstructorCard[];
  userCoords: { lat: number; lng: number } | null;
}) {
  const navigate = useNavigate();

  // Posiciona pins demonstrativos dentro da área visual do mapa local
  const positioned = instructors.slice(0, 6).map((inst, idx) => {
    const leftPositions = [22, 48, 74, 34, 62, 82];
    const topPositions = [42, 34, 52, 68, 66, 38];
    return {
      inst,
      left: `${leftPositions[idx % leftPositions.length]}%`,
      top: `${topPositions[idx % topPositions.length]}%`,
    };
  });

  return (
    <div className="demo-map" role="region" aria-label="Mapa demonstrativo de instrutores">
      {positioned.map(({ inst, left, top }) => (
        <button
          key={inst.id}
          type="button"
          className="demo-map-pin"
          style={{ left, top }}
          onClick={() => navigate(`/candidato/instrutores/${inst.id}`)}
          title={`${inst.nome} — ${inst.municipio}/${inst.uf}`}
        >
          {inst.nome.split(' ')[0]} • R$ {inst.preco_hora.toFixed(0)}
        </button>
      ))}
      <div className="demo-map-badge">
        Mapa local demonstrativo (sem API externa)
        {userCoords ? ` • Sua localização ativa (${userCoords.lat.toFixed(2)}, ${userCoords.lng.toFixed(2)})` : ''}
      </div>
    </div>
  );
}
