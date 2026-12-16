import React, { useEffect, useState } from 'react';
import { AppShell } from '../../components/AppShell';
import { adminService } from '../../services/admin.service';
import { AuditLog } from '../../types';
import { formatDateTime } from '../../utils/format';
import { ErrorBanner, LoadingState } from '../../components/Feedback';

export function AdminAuditPage() {
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [entidade, setEntidade] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const res = await adminService.listAudit({ entidade: entidade || undefined, limit: 150 });
        setLogs(res.auditoria);
        setError(null);
      } catch {
        setError('Erro ao carregar registros de auditoria.');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [entidade]);

  return (
    <AppShell sectionTitle="Auditoria">
      <div className="stack">
        <div className="row between">
          <div>
            <h1>Trilha de auditoria (somente leitura)</h1>
            <p className="muted" style={{ marginTop: 4 }}>
              Registro imutável de validações, agendamentos, pagamentos demonstrativos e denúncias.
            </p>
          </div>
          <select
            aria-label="Filtrar auditoria por entidade"
            value={entidade}
            onChange={(e) => setEntidade(e.target.value)}
            style={{ width: 220 }}
          >
            <option value="">Todas as entidades</option>
            <option value="INSTRUTOR">Instrutor</option>
            <option value="AGENDAMENTO">Agendamento</option>
            <option value="PAGAMENTO">Pagamento</option>
            <option value="AVALIACAO">Avaliação</option>
            <option value="DENUNCIA">Denúncia</option>
            <option value="DOCUMENTO_INSTRUTOR">Documento</option>
            <option value="USUARIO">Usuário</option>
          </select>
        </div>

        <ErrorBanner message={error} />

        {loading ? (
          <LoadingState message="Carregando trilha de auditoria..." />
        ) : (
          <div className="panel">
            <div className="table-wrapper" tabIndex={0}>
              <table className="table">
                <thead>
                  <tr>
                    <th scope="col">Data / hora</th>
                    <th scope="col">Responsável</th>
                    <th scope="col">Entidade</th>
                    <th scope="col">Ação</th>
                    <th scope="col">Detalhes</th>
                  </tr>
                </thead>
                <tbody>
                  {logs.map((log) => (
                    <tr key={log.id}>
                      <td className="number">{formatDateTime(log.data_hora)}</td>
                      <td>
                        <strong>{log.responsavel_nome}</strong>
                        {log.responsavel_perfil && (
                          <>
                            <br />
                            <small>{log.responsavel_perfil}</small>
                          </>
                        )}
                      </td>
                      <td>
                        <span className="chip gray">
                          {log.entidade} #{log.entidade_id}
                        </span>
                      </td>
                      <td>
                        <strong>{log.acao}</strong>
                      </td>
                      <td>{log.detalhes || '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
