import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AppShell } from '../../components/AppShell';
import { instructorService } from '../../services/instructor.service';
import { InstructorDetail } from '../../types';
import { DIAS_SEMANA, formatCurrency, formatDateOnly, getInitials } from '../../utils/format';
import { ErrorBanner, LoadingState } from '../../components/Feedback';
import { CarIcon, StarIcon } from '../../components/Icons';

export function InstructorProfilePage() {
  const { id } = useParams();
  const [instructor, setInstructor] = useState<InstructorDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      setLoading(true);
      setError(null);
      try {
        const res = await instructorService.getPublicProfile(Number(id));
        setInstructor(res.instrutor);
      } catch {
        setError('Não foi possível carregar o perfil do instrutor.');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  return (
    <AppShell sectionTitle="Perfil do instrutor">
      <div className="stack">
        <div className="row between">
          <Link to="/candidato/buscar" className="btn btn-outline btn-sm">
            ‹ Voltar à busca
          </Link>
          {instructor?.apto_receber_solicitacoes && (
            <Link to={`/candidato/agendar/${instructor.id}`} className="btn">
              Solicitar aula
            </Link>
          )}
        </div>

        <ErrorBanner message={error} />

        {loading ? (
          <LoadingState message="Carregando perfil profissional..." />
        ) : instructor ? (
          <>
            <div className="panel">
              <div className="row between" style={{ alignItems: 'flex-start' }}>
                <div className="row">
                  <span className="avatar avatar-lg">{getInitials(instructor.nome)}</span>
                  <div>
                    <div className="row" style={{ gap: 8 }}>
                      <h1>{instructor.nome}</h1>
                      {instructor.apto_receber_solicitacoes ? (
                        <span className="chip ok">Instrutor verificado</span>
                      ) : (
                        <span className="chip red">Indisponível (RN01)</span>
                      )}
                    </div>
                    <p className="muted" style={{ marginTop: 4 }}>
                      {instructor.municipio} – {instructor.uf} • {instructor.regiao_atuacao}
                    </p>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <small>Preço por hora</small>
                  <div className="metric number">{formatCurrency(instructor.preco_hora)}</div>
                  <div className="yellow row" style={{ justifyContent: 'flex-end', gap: 4 }}>
                    <StarIcon filled />{' '}
                    <strong>
                      {instructor.nota_media > 0 ? instructor.nota_media.toFixed(1) : 'Novo'}
                    </strong>
                    <small>({instructor.total_avaliacoes} avaliações)</small>
                  </div>
                </div>
              </div>

              <div className="line" />
              <p className="muted">{instructor.bio || 'Sem descrição adicional informada.'}</p>
              <div className="row" style={{ marginTop: 12 }}>
                <small>
                  Autorização demonstrativa válida até:{' '}
                  <strong>{formatDateOnly(instructor.autorizacao_validade)}</strong>
                </small>
                {Boolean(instructor.atende_sem_veiculo) && (
                  <span className="chip gray">Também atende no veículo do candidato</span>
                )}
              </div>
            </div>

            <div className="grid g2">
              <div className="panel stack-sm">
                <h2>Veículos disponíveis</h2>
                {instructor.veiculos.length === 0 ? (
                  <p className="muted">
                    Este instrutor realiza atendimentos sem veículo próprio cadastrado.
                  </p>
                ) : (
                  instructor.veiculos.map((v) => (
                    <div key={v.id} className="panel-compact row between">
                      <div className="row">
                        <CarIcon />
                        <div>
                          <strong>
                            {v.modelo} ({v.ano})
                          </strong>
                          <br />
                          <small>
                            Câmbio: {v.cambio === 'AUTOMATICO' ? 'Automático' : 'Manual'}
                          </small>
                        </div>
                      </div>
                      <span className="chip ok">Ativo</span>
                    </div>
                  ))
                )}
              </div>

              <div className="panel stack-sm">
                <h2>Disponibilidade semanal</h2>
                {instructor.disponibilidades.length === 0 ? (
                  <p className="muted">Nenhuma disponibilidade cadastrada.</p>
                ) : (
                  <div className="stack-sm">
                    {instructor.disponibilidades.map((d) => (
                      <div key={d.id} className="row between panel-compact">
                        <strong>{DIAS_SEMANA[d.dia_semana]}</strong>
                        <span className="number">
                          {d.hora_inicio} às {d.hora_fim}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="panel stack-sm">
              <h2>Avaliações dos alunos ({instructor.avaliacoes.length})</h2>
              {instructor.avaliacoes.length === 0 ? (
                <p className="muted">Este instrutor ainda não possui avaliações registradas.</p>
              ) : (
                instructor.avaliacoes.map((av) => (
                  <div key={av.id} className="panel-compact stack-sm">
                    <div className="row between">
                      <strong>{av.candidato_nome}</strong>
                      <span className="chip">{av.nota},0 / 5</span>
                    </div>
                    <p className="muted">{av.comentario || 'Avaliação registrada sem comentário.'}</p>
                    <small>{formatDateOnly(av.criado_em)}</small>
                  </div>
                ))
              )}
            </div>
          </>
        ) : null}
      </div>
    </AppShell>
  );
}
