import React, { useEffect, useState } from 'react';
import { AppShell } from '../../components/AppShell';
import { ErrorBanner, LoadingState } from '../../components/Feedback';
import { StatusBadge } from '../../components/StatusBadge';
import { Badge, Card, DataTable, Select } from '../../components/ui';
import { adminService } from '../../services/admin.service';
import { UserProfile } from '../../types';
import { formatDateOnly } from '../../utils/format';

export function AdminUsersPage() {
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [perfil, setPerfil] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const res = await adminService.listUsers(perfil || undefined);
        setUsers(res.usuarios);
        setError(null);
      } catch {
        setError('Erro ao carregar lista de usuários.');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [perfil]);

  return (
    <AppShell sectionTitle="Usuários">
      <div className="stack">
        <div className="row between">
          <div>
            <h1>Usuários cadastrados</h1>
            <p className="muted" style={{ marginTop: 4 }}>
              Consulta geral de candidatos, instrutores e administradores.
            </p>
          </div>
          <div style={{ width: 210, maxWidth: '100%' }}>
            <Select
              aria-label="Filtrar usuários por perfil"
              value={perfil}
              onChange={(e) => setPerfil(e.target.value)}
            >
              <option value="">Todos os perfis</option>
              <option value="CANDIDATO">Candidatos</option>
              <option value="INSTRUTOR">Instrutores</option>
              <option value="ADMIN">Administradores</option>
            </Select>
          </div>
        </div>

        <ErrorBanner message={error} />

        {loading ? (
          <LoadingState message="Carregando usuários..." />
        ) : (
          <Card>
            <DataTable
              caption="Lista de usuários cadastrados"
              rows={users}
              rowKey={(u) => u.id}
              searchPlaceholder="Buscar usuário por nome, e-mail ou município..."
              searchFilter={(u, q) =>
                u.nome.toLowerCase().includes(q) ||
                u.email.toLowerCase().includes(q) ||
                u.municipio.toLowerCase().includes(q)
              }
              columns={[
                { key: 'id', header: 'ID', render: (u) => <span className="number">#{u.id}</span> },
                {
                  key: 'nome',
                  header: 'Nome / E-mail',
                  render: (u) => (
                    <div>
                      <strong>{u.nome}</strong>
                      <br />
                      <small>{u.email}</small>
                    </div>
                  ),
                },
                {
                  key: 'perfil',
                  header: 'Perfil',
                  render: (u) => <Badge tone="neutral">{u.perfil}</Badge>,
                },
                {
                  key: 'municipio',
                  header: 'Município',
                  render: (u) => `${u.municipio} – ${u.uf}`,
                },
                {
                  key: 'situacao',
                  header: 'Situação',
                  render: (u) => (
                    <div className="row" style={{ gap: 6 }}>
                      <StatusBadge status={u.status_conta} />
                      {u.status_validacao && <StatusBadge status={u.status_validacao} />}
                    </div>
                  ),
                },
                {
                  key: 'criado_em',
                  header: 'Cadastro',
                  align: 'right',
                  render: (u) => <span className="number">{formatDateOnly(u.criado_em)}</span>,
                },
              ]}
            />
          </Card>
        )}
      </div>
    </AppShell>
  );
}
