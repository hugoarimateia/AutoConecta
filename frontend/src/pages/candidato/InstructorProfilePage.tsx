import React, { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AppShell } from '../../components/AppShell';
import { ErrorState } from '../../components/Feedback';
import { CarIcon, StarIcon } from '../../components/Icons';
import { Avatar, Badge, Card, InstructorProfileSkeleton } from '../../components/ui';
import { instructorService } from '../../services/instructor.service';
import { InstructorDetail } from '../../types';
import { DIAS_SEMANA, formatCurrency, formatDateOnly } from '../../utils/format';

export function InstructorProfilePage() {
  const { id } = useParams();
  const [instructor, setInstructor] = useState<InstructorDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<unknown | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await instructorService.getPublicProfile(Number(id));
      setInstructor(res.instrutor);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    void load();
  }, [load]);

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

        {error ? (
          <ErrorState error={error} onRetry={load} retrying={loading} />
        ) : loading ? (
          <InstructorProfileSkeleton statusText="Carregando perfil profissional..." />
        ) : instructor ? (
          <>
            <Card elevated className="stack">
              <div className="row between" style={{ alignItems: 'flex-start' }}>
                <div className="row">
                  <Avatar name={instructor.nome} size="lg" />
                  <div>
                    <div className="row" style={{ gap: 8 }}>
                      <h1>{instructor.nome}</h1>
                      {instructor.apto_receber_solicitacoes ? (
                        <Badge tone="success">Instrutor verificado</Badge>
                      ) : (
                        <Badge tone="danger">Indisponível (RN01)</Badge>
                      )}
                    </div>
                    <p className="muted" style={{ marginTop: 4 }}>
                      {instructor.municipio} – {instructor.uf} · {instructor.regiao_atuacao}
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

              <div className="row">
                <small>
                  Autorização demonstrativa válida até:{' '}
                  <strong>{formatDateOnly(instructor.autorizacao_validade)}</strong>
                </small>
                {Boolean(instructor.atende_sem_veiculo) && (
                  <Badge tone="neutral">Também atende no veículo do candidato</Badge>
                )}
              </div>
            </Card>

            <div className="grid g2">
              <Card className="stack-sm">
                <h2>Veículos disponíveis</h2>
                {instructor.veiculos.length === 0 ? (
                  <p className="muted">
                    Este instrutor realiza atendimentos sem veículo próprio cadastrado.
                  </p>
                ) : (
                  instructor.veiculos.map((v) => (
                    <Card key={v.id} elevated className="row between">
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
                      <Badge tone="success">Ativo</Badge>
                    </Card>
                  ))
                )}
              </Card>

              <Card className="stack-sm">
                <h2>Disponibilidade semanal</h2>
                {instructor.disponibilidades.length === 0 ? (
                  <p className="muted">Nenhuma disponibilidade cadastrada.</p>
                ) : (
                  <div className="stack-sm">
                    {instructor.disponibilidades.map((d) => (
                      <Card key={d.id} elevated className="row between">
                        <strong>{DIAS_SEMANA[d.dia_semana]}</strong>
                        <span className="number">
                          {d.hora_inicio} às {d.hora_fim}
                        </span>
                      </Card>
                    ))}
                  </div>
                )}
              </Card>
            </div>

            <Card className="stack-sm">
              <h2>Avaliações dos alunos ({instructor.avaliacoes.length})</h2>
              {instructor.avaliacoes.length === 0 ? (
                <p className="muted">Este instrutor ainda não possui avaliações registradas.</p>
              ) : (
                instructor.avaliacoes.map((av) => (
                  <Card key={av.id} elevated className="stack-sm">
                    <div className="row between">
                      <strong>{av.candidato_nome}</strong>
                      <Badge tone="accent">{av.nota},0 / 5</Badge>
                    </div>
                    <p className="muted">{av.comentario || 'Avaliação registrada sem comentário.'}</p>
                    <small>{formatDateOnly(av.criado_em)}</small>
                  </Card>
                ))
              )}
            </Card>
          </>
        ) : null}
      </div>
    </AppShell>
  );
}
