import React, { useCallback, useEffect, useState } from 'react';
import { AppShell } from '../../components/AppShell';
import { adminService } from '../../services/admin.service';
import { ComplaintItem } from '../../types';
import { ApiError } from '../../services/api';
import { formatDateTime } from '../../utils/format';
import { StatusBadge } from '../../components/StatusBadge';
import { Modal } from '../../components/Modal';
import { EmptyState, ErrorBanner, LoadingState, SuccessBanner } from '../../components/Feedback';

export function AdminComplaintsPage() {
  const [complaints, setComplaints] = useState<ComplaintItem[]>([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [selected, setSelected] = useState<ComplaintItem | null>(null);
  const [nextStatus, setNextStatus] = useState('EM_ANALISE');
  const [justificativa, setJustificativa] = useState('');

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await adminService.listComplaints(statusFilter || undefined);
      setComplaints(res.denuncias);
      setError(null);
    } catch {
      setError('Erro ao carregar denúncias.');
    } finally {
      setLoading(false);
    }
  }, [statusFilter]);

  useEffect(() => {
    load();
  }, [load]);

  function openModal(item: ComplaintItem) {
    setSelected(item);
    setNextStatus(item.status === 'ABERTA' ? 'RESOLVIDA' : item.status);
    setJustificativa(item.justificativa_admin || '');
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!selected) return;
    setSaving(true);
    setError(null);
    setSuccess(null);
    try {
      await adminService.decideComplaint(selected.id, {
        status: nextStatus,
        justificativa_admin: justificativa.trim(),
      });
      setSuccess(`Ocorrência #D-${String(selected.id).padStart(3, '0')} atualizada e auditada.`);
      setSelected(null);
      await load();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Erro ao atualizar ocorrência.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <AppShell sectionTitle="Denúncias">
      <div className="stack">
        <div className="row between">
          <div>
            <h1>Gestão de denúncias</h1>
            <p className="muted" style={{ marginTop: 4 }}>
              Analise ocorrências registradas por usuários e documente a decisão administrativa
              (US16).
            </p>
          </div>
          <select
            aria-label="Filtrar denúncias"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            style={{ width: 200 }}
          >
            <option value="">Todos os estados</option>
            <option value="ABERTA">Aberta</option>
            <option value="EM_ANALISE">Em análise</option>
            <option value="RESOLVIDA">Resolvida</option>
            <option value="ARQUIVADA">Arquivada</option>
          </select>
        </div>

        <ErrorBanner message={error} />
        <SuccessBanner message={success} />

        {loading ? (
          <LoadingState message="Carregando ocorrências..." />
        ) : complaints.length === 0 ? (
          <EmptyState
            title="Nenhuma ocorrência encontrada"
            description="Não há denúncias registradas para este filtro."
          />
        ) : (
          <div className="stack">
            {complaints.map((c) => (
              <article key={c.id} className="panel stack-sm">
                <div className="row between">
                  <div className="row" style={{ gap: 8 }}>
                    <strong>
                      #D-{String(c.id).padStart(3, '0')} • {c.motivo}
                    </strong>
                    <StatusBadge status={c.status} />
                  </div>
                  <button type="button" className="btn btn-sm" onClick={() => openModal(c)}>
                    Analisar ocorrência
                  </button>
                </div>
                <p className="muted">{c.descricao}</p>
                <small>
                  Autor: <strong>{c.autor_nome}</strong> ({c.autor_perfil})
                  {c.denunciado_nome ? ` • Envolvido: ${c.denunciado_nome}` : ''}
                  {c.agendamento_id ? ` • Aula #${c.agendamento_id}` : ''} •{' '}
                  {formatDateTime(c.criado_em)}
                </small>
                {c.justificativa_admin && (
                  <div className="note">
                    <strong>Parecer ({c.analisado_por_nome || 'Admin'}):</strong>{' '}
                    {c.justificativa_admin}
                  </div>
                )}
              </article>
            ))}
          </div>
        )}

        <Modal
          open={Boolean(selected)}
          title={`Tratar denúncia #D-${selected ? String(selected.id).padStart(3, '0') : ''}`}
          onClose={() => setSelected(null)}
        >
          <form onSubmit={handleSave} className="stack">
            <div className="form-group">
              <label className="form-label" htmlFor="dc-st">
                Novo status *
              </label>
              <select
                id="dc-st"
                value={nextStatus}
                onChange={(e) => setNextStatus(e.target.value)}
              >
                <option value="ABERTA">Aberta</option>
                <option value="EM_ANALISE">Em análise</option>
                <option value="RESOLVIDA">Resolvida</option>
                <option value="ARQUIVADA">Arquivada</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="dc-just">
                Justificativa administrativa *
              </label>
              <textarea
                id="dc-just"
                required
                minLength={5}
                value={justificativa}
                onChange={(e) => setJustificativa(e.target.value)}
              />
            </div>

            <div className="row">
              <button type="submit" className="btn" disabled={saving}>
                {saving ? 'Salvando...' : 'Salvar parecer'}
              </button>
              <button type="button" className="btn btn-outline" onClick={() => setSelected(null)}>
                Cancelar
              </button>
            </div>
          </form>
        </Modal>
      </div>
    </AppShell>
  );
}
