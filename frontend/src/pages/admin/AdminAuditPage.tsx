import React, { useEffect, useState } from 'react';
import { AppShell } from '../../components/AppShell';
import { ErrorBanner, LoadingState } from '../../components/Feedback';
import { Badge, Card, DataTable, Select } from '../../components/ui';
import { adminService } from '../../services/admin.service';
import { AuditLog } from '../../types';
import { formatDateTime } from '../../utils/format';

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
          <div style={{ width: 220, maxWidth: '100%' }}>
            <Select
              aria-label="Filtrar auditoria por entidade"
              value={entidade}
              onChange={(e) => setEntidade(e.target.value)}
            >
              <option value="">Todas as entidades</option>
              <option value="INSTRUTOR">Instrutor</option>
              <option value="AGENDAMENTO">Agendamento</option>
              <option value="PAGAMENTO">Pagamento</option>
              <option value="AVALIACAO">Avaliação</option>
              <option value="DENUNCIA">Denúncia</option>
              <option value="DOCUMENTO_INSTRUTOR">Documento</option>
              <option value="USUARIO">Usuário</option>
            </Select>
          </div>
        </div>

        <ErrorBanner message={error} />

        {loading ? (
          <LoadingState message="Carregando trilha de auditoria..." />
        ) : (
          <Card>
            <DataTable
              caption="Trilha de auditoria administrativa"
              rows={logs}
              rowKey={(log) => log.id}
              searchPlaceholder="Buscar por responsável, ação, entidade ou detalhes..."
              searchFilter={(log, q) =>
                (log.responsavel_nome || '').toLowerCase().includes(q) ||
                log.acao.toLowerCase().includes(q) ||
                log.entidade.toLowerCase().includes(q) ||
                (log.detalhes || '').toLowerCase().includes(q)
              }
              pageSize={15}
              columns={[
                {
                  key: 'data',
                  header: 'Data / hora',
                  render: (log) => <span className="number">{formatDateTime(log.data_hora)}</span>,
                },
                {
                  key: 'responsavel',
                  header: 'Responsável',
                  render: (log) => (
                    <div>
                      <strong>{log.responsavel_nome}</strong>
                      {log.responsavel_perfil && (
                        <>
                          <br />
                          <small>{log.responsavel_perfil}</small>
                        </>
                      )}
                    </div>
                  ),
                },
                {
                  key: 'entidade',
                  header: 'Entidade',
                  render: (log) => (
                    <Badge tone="neutral">
                      {log.entidade} #{log.entidade_id}
                    </Badge>
                  ),
                },
                {
                  key: 'acao',
                  header: 'Ação',
                  render: (log) => <strong>{log.acao}</strong>,
                },
                {
                  key: 'detalhes',
                  header: 'Detalhes',
                  render: (log) => log.detalhes || '—',
                },
              ]}
            />
          </Card>
        )}
      </div>
    </AppShell>
  );
}
