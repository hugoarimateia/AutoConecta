import React, { useEffect, useState } from 'react';
import { AppShell } from '../../components/AppShell';
import { adminService } from '../../services/admin.service';
import { UserProfile } from '../../types';
import { formatDateOnly } from '../../utils/format';
import { StatusBadge } from '../../components/StatusBadge';
import { ErrorBanner, LoadingState } from '../../components/Feedback';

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
          <select
            aria-label="Filtrar usuários por perfil"
            value={perfil}
            onChange={(e) => setPerfil(e.target.value)}
            style={{ width: 200 }}
          >
            <option value="">Todos os perfis</option>
            <option value="CANDIDATO">Candidatos</option>
            <option value="INSTRUTOR">Instrutores</option>
            <option value="ADMIN">Administradores</option>
          </select>
        </div>

        <ErrorBanner message={error} />

        {loading ? (
          <LoadingState message="Carregando usuários..." />
        ) : (
          <div className="panel">
            <div className="table-wrapper" tabIndex={0}>
              <table className="table">
                <thead>
                  <tr>
                    <th scope="col">ID</th>
                    <th scope="col">Nome / E-mail</th>
                    <th scope="col">Perfil</th>
                    <th scope="col">Município</th>
                    <th scope="col">Situação</th>
                    <th scope="col">Cadastro</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u.id}>
                      <td>#{u.id}</td>
                      <td>
                        <strong>{u.nome}</strong>
                        <br />
                        <small>{u.email}</small>
                      </td>
                      <td>
                        <span className="chip gray">{u.perfil}</span>
                      </td>
                      <td>
                        {u.municipio} – {u.uf}
                      </td>
                      <td>
                        <StatusBadge status={u.status_conta} />{' '}
                        {u.status_validacao && <StatusBadge status={u.status_validacao} />}
                      </td>
                      <td className="number">{formatDateOnly(u.criado_em)}</td>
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
