import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AppShell } from '../../components/AppShell';
import { EmptyState, ErrorState } from '../../components/Feedback';
import {
  AlertIcon,
  CalendarIcon,
  DocumentIcon,
  ShieldIcon,
  UsersIcon,
  WalletIcon,
} from '../../components/Icons';
import { StatusBadge } from '../../components/StatusBadge';
import { Avatar, Badge, Card, DashboardSkeleton, DashboardStat } from '../../components/ui';
import { adminService, AdminInstructorItem } from '../../services/admin.service';
import { AuditLog, ComplaintItem } from '../../types';
import { formatCurrency, formatDateTime } from '../../utils/format';

export function AdminDashboardPage() {
  const [indicadores, setIndicadores] = useState({
    instrutores_ativos: 0,
    instrutores_pendentes: 0,
    total_candidatos: 0,
    aulas_confirmadas: 0,
    aulas_concluidas: 0,
    denuncias_abertas: 0,
    volume_demo_confirmado: 0,
  });
  const [fila, setFila] = useState<AdminInstructorItem[]>([]);
  const [denuncias, setDenuncias] = useState<ComplaintItem[]>([]);
  const [auditoria, setAuditoria] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<unknown | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await adminService.dashboard();
      setIndicadores(res.indicadores);
      setFila(res.fila_validacao);
      setDenuncias(res.denuncias_recentes);
      setAuditoria(res.auditoria_recente);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  return (
    <AppShell sectionTitle="Painel administrativo">
      <div className="stack">
        <div className="row between">
          <div>
            <h1>Visão geral da plataforma</h1>
            <p className="muted" style={{ marginTop: 4 }}>
              Validação profissional (RN01), denúncias, volume demonstrativo (RN04) e auditoria.
            </p>
          </div>
          <Link to="/admin/validacao" className="btn">
            Abrir fila de validação
          </Link>
        </div>

        {error ? (
          <ErrorState error={error} onRetry={load} retrying={loading} />
        ) : loading ? (
          <DashboardSkeleton variant="admin" statusText="Carregando indicadores administrativos..." />
        ) : (
          <>
            <div className="grid g4">
              <DashboardStat
                label="Instrutores ativos"
                value={indicadores.instrutores_ativos}
                hint={`${indicadores.total_candidatos} candidato(s) cadastrado(s)`}
                icon={<UsersIcon />}
              />
              <DashboardStat
                label="Validações pendentes"
                value={indicadores.instrutores_pendentes}
                hint="Aguardando análise documental"
                icon={<ShieldIcon />}
                accent
              />
              <DashboardStat
                label="Aulas confirmadas / concluídas"
                value={`${indicadores.aulas_confirmadas} / ${indicadores.aulas_concluidas}`}
                hint="Agendamentos registrados na plataforma"
                icon={<CalendarIcon />}
              />
              <DashboardStat
                label="Denúncias abertas"
                value={indicadores.denuncias_abertas}
                hint={`Volume demo confirmado: ${formatCurrency(indicadores.volume_demo_confirmado)}`}
                icon={<AlertIcon />}
              />
            </div>

            <div className="grid g4">
              <Link to="/admin/validacao" className="ac-card interactive row">
                <ShieldIcon className="ico yellow" />
                <div>
                  <strong>Validação profissional</strong>
                  <br />
                  <small>{indicadores.instrutores_pendentes} pendente(s)</small>
                </div>
              </Link>
              <Link to="/admin/usuarios" className="ac-card interactive row">
                <UsersIcon className="ico yellow" />
                <div>
                  <strong>Usuários</strong>
                  <br />
                  <small>Consulta por perfil</small>
                </div>
              </Link>
              <Link to="/admin/pagamentos" className="ac-card interactive row">
                <WalletIcon className="ico yellow" />
                <div>
                  <strong>Pagamentos demo</strong>
                  <br />
                  <small>{formatCurrency(indicadores.volume_demo_confirmado)}</small>
                </div>
              </Link>
              <Link to="/admin/auditoria" className="ac-card interactive row">
                <DocumentIcon className="ico yellow" />
                <div>
                  <strong>Auditoria</strong>
                  <br />
                  <small>Trilha imutável de decisões</small>
                </div>
              </Link>
            </div>

            <div className="grid g-asym">
              <Card className="stack-sm">
                <div className="row between">
                  <h2>Fila de validação de instrutores</h2>
                  <Link to="/admin/validacao" className="btn btn-ghost btn-sm">
                    Gerenciar ›
                  </Link>
                </div>
                {fila.length === 0 ? (
                  <EmptyState
                    icon={<ShieldIcon />}
                    compact
                    title="Fila de validação em dia"
                    description="Nenhum instrutor pendente ou em correção no momento."
                  />
                ) : (
                  <div className="table-wrapper" tabIndex={0} role="region" aria-label="Fila de validação">
                    <table className="table responsive-stack">
                      <thead>
                        <tr>
                          <th scope="col">Instrutor</th>
                          <th scope="col">Docs</th>
                          <th scope="col">Situação</th>
                          <th scope="col">Ação</th>
                        </tr>
                      </thead>
                      <tbody>
                        {fila.map((inst) => (
                          <tr key={inst.id}>
                            <td data-label="Instrutor">
                              <div className="row" style={{ gap: 8 }}>
                                <Avatar name={inst.nome} />
                                <div>
                                  <strong>{inst.nome}</strong>
                                  <br />
                                  <small>
                                    {inst.municipio} – {inst.uf}
                                  </small>
                                </div>
                              </div>
                            </td>
                            <td data-label="Docs">{inst.total_documentos}</td>
                            <td data-label="Situação">
                              <StatusBadge status={inst.status_validacao} />
                            </td>
                            <td data-label="Ação">
                              <Link to="/admin/validacao" className="btn btn-outline btn-sm">
                                Analisar
                              </Link>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </Card>

              <Card className="stack-sm">
                <div className="row between">
                  <h2>Ocorrências</h2>
                  <Link to="/admin/denuncias" className="btn btn-ghost btn-sm">
                    Gerenciar ›
                  </Link>
                </div>
                <small>Denúncias em acompanhamento (US16).</small>
                <div className="line" />
                {denuncias.length === 0 ? (
                  <p className="muted">Nenhuma denúncia registrada.</p>
                ) : (
                  <div className="stack-sm">
                    {denuncias.slice(0, 3).map((d) => (
                      <Card key={d.id} elevated className="stack-sm">
                        <div className="row between">
                          <strong>#D-{String(d.id).padStart(3, '0')}</strong>
                          <StatusBadge status={d.status} />
                        </div>
                        <p style={{ fontSize: 13 }}>{d.motivo}</p>
                        <small>
                          Autor: {d.autor_nome}
                          {d.agendamento_id ? ` · Aula #${d.agendamento_id}` : ''}
                        </small>
                      </Card>
                    ))}
                  </div>
                )}
              </Card>
            </div>

            <Card className="stack-sm">
              <div className="row between">
                <h2>Atividade recente (Auditoria)</h2>
                <Link to="/admin/auditoria" className="btn btn-ghost btn-sm">
                  Consultar auditoria ›
                </Link>
              </div>
              <div className="table-wrapper" tabIndex={0} role="region" aria-label="Atividade recente">
                <table className="table responsive-stack">
                  <thead>
                    <tr>
                      <th scope="col">Ação</th>
                      <th scope="col">Responsável</th>
                      <th scope="col">Referência</th>
                      <th scope="col">Data / hora</th>
                    </tr>
                  </thead>
                  <tbody>
                    {auditoria.map((log) => (
                      <tr key={log.id}>
                        <td data-label="Ação">
                          <strong>{log.acao}</strong>
                          <br />
                          <small>{log.detalhes}</small>
                        </td>
                        <td data-label="Responsável">{log.responsavel_nome}</td>
                        <td data-label="Referência">
                          <Badge tone="neutral">
                            {log.entidade} #{log.entidade_id}
                          </Badge>
                        </td>
                        <td data-label="Data / hora" className="number">
                          {formatDateTime(log.data_hora)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </>
        )}
      </div>
    </AppShell>
  );
}
