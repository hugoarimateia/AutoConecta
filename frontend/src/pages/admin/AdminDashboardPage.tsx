import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AppShell } from '../../components/AppShell';
import { adminService, AdminInstructorItem } from '../../services/admin.service';
import { AuditLog, ComplaintItem } from '../../types';
import { formatDateTime, getInitials } from '../../utils/format';
import { StatusBadge } from '../../components/StatusBadge';
import { ErrorBanner, LoadingState } from '../../components/Feedback';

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
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const res = await adminService.dashboard();
        setIndicadores(res.indicadores);
        setFila(res.fila_validacao);
        setDenuncias(res.denuncias_recentes);
        setAuditoria(res.auditoria_recente);
        setError(null);
      } catch {
        setError('Erro ao carregar o painel administrativo.');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <AppShell sectionTitle="Visão geral">
      <div className="stack">
        <div className="row between">
          <div>
            <h1>Visão geral</h1>
            <p className="muted" style={{ marginTop: 4 }}>
              Acompanhe cadastros profissionais, denúncias e auditoria da plataforma AutoConecta.
            </p>
          </div>
          <Link to="/admin/validacao" className="btn">
            Analisar cadastros
          </Link>
        </div>

        <ErrorBanner message={error} />

        {loading ? (
          <LoadingState message="Carregando indicadores administrativos..." />
        ) : (
          <>
            <div className="grid g4">
              <div className="panel">
                <div className="muted">Instrutores ativos</div>
                <div className="metric">{indicadores.instrutores_ativos}</div>
                <small>Aprovados com autorização válida</small>
              </div>
              <div className="panel">
                <div className="muted">Aguardando análise</div>
                <div className="metric yellow">{indicadores.instrutores_pendentes}</div>
                <small>Credenciais pendentes ou correção</small>
              </div>
              <div className="panel">
                <div className="muted">Aulas confirmadas / concluídas</div>
                <div className="metric">
                  {indicadores.aulas_confirmadas} / {indicadores.aulas_concluidas}
                </div>
                <small>Agendamentos registrados no MySQL</small>
              </div>
              <div className="panel">
                <div className="muted">Denúncias abertas</div>
                <div className="metric">{indicadores.denuncias_abertas}</div>
                <small>Aguardando encaminhamento</small>
              </div>
            </div>

            <div className="grid g-asym">
              <div className="panel stack-sm">
                <div className="row between">
                  <h2>Validação profissional</h2>
                  <Link to="/admin/validacao" className="yellow" style={{ fontSize: 13 }}>
                    Ver todos ›
                  </Link>
                </div>
                <small>Cadastros que exigem revisão documental (US14).</small>
                {fila.length === 0 ? (
                  <p className="muted" style={{ marginTop: 10 }}>
                    Nenhum instrutor pendente na fila de validação.
                  </p>
                ) : (
                  <div className="table-wrapper" tabIndex={0}>
                    <table className="table">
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
                            <td>
                              <div className="row">
                                <span className="avatar">{getInitials(inst.nome)}</span>
                                <div>
                                  <strong>{inst.nome}</strong>
                                  <br />
                                  <small>
                                    {inst.municipio} – {inst.uf}
                                  </small>
                                </div>
                              </div>
                            </td>
                            <td>{inst.total_documentos}</td>
                            <td>
                              <StatusBadge status={inst.status_validacao} />
                            </td>
                            <td>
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
              </div>

              <div className="panel stack-sm">
                <div className="row between">
                  <h2>Ocorrências</h2>
                  <Link to="/admin/denuncias" className="yellow" style={{ fontSize: 13 }}>
                    Gerenciar ›
                  </Link>
                </div>
                <small>Denúncias em acompanhamento (US16).</small>
                <div className="line" />
                {denuncias.length === 0 ? (
                  <p className="muted">Nenhuma denúncia registrada.</p>
                ) : (
                  denuncias.slice(0, 3).map((d) => (
                    <div key={d.id} className="panel-compact stack-sm">
                      <div className="row between">
                        <strong>#D-{String(d.id).padStart(3, '0')}</strong>
                        <StatusBadge status={d.status} />
                      </div>
                      <p style={{ fontSize: 13 }}>{d.motivo}</p>
                      <small>
                        Autor: {d.autor_nome}
                        {d.agendamento_id ? ` • Aula #${d.agendamento_id}` : ''}
                      </small>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="panel stack-sm">
              <div className="row between">
                <h2>Atividade recente (Auditoria)</h2>
                <Link to="/admin/auditoria" className="yellow" style={{ fontSize: 13 }}>
                  Consultar auditoria ›
                </Link>
              </div>
              <div className="table-wrapper" tabIndex={0}>
                <table className="table">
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
                        <td>
                          <strong>{log.acao}</strong>
                          <br />
                          <small>{log.detalhes}</small>
                        </td>
                        <td>{log.responsavel_nome}</td>
                        <td>
                          {log.entidade} #{log.entidade_id}
                        </td>
                        <td className="number">{formatDateTime(log.data_hora)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>
    </AppShell>
  );
}
