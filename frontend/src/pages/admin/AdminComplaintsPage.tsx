import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AppShell } from '../../components/AppShell';
import { EmptyState, ErrorBanner, ErrorState, RefreshingBar } from '../../components/Feedback';
import { AlertIcon } from '../../components/Icons';
import { Modal } from '../../components/Modal';
import { StatusBadge } from '../../components/StatusBadge';
import { BookingListSkeleton, Button, Card, FormField, Select } from '../../components/ui';
import { useToast } from '../../contexts/ToastContext';
import { adminService } from '../../services/admin.service';
import { ApiError } from '../../services/api';
import { ComplaintItem } from '../../types';
import { formatDateTime } from '../../utils/format';

export function AdminComplaintsPage() {
  const { pushToast } = useToast();
  const [complaints, setComplaints] = useState<ComplaintItem[]>([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [selected, setSelected] = useState<ComplaintItem | null>(null);
  const [nextStatus, setNextStatus] = useState('EM_ANALISE');
  const [justificativa, setJustificativa] = useState('');

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loadError, setLoadError] = useState<unknown | null>(null);
  const [error, setError] = useState<string | null>(null);
  const hasLoadedRef = useRef(false);

  const load = useCallback(async () => {
    if (hasLoadedRef.current) setRefreshing(true);
    else setLoading(true);
    try {
      const res = await adminService.listComplaints(statusFilter || undefined);
      hasLoadedRef.current = true;
      setComplaints(res.denuncias);
      setLoadError(null);
    } catch (err) {
      setLoadError(err);
    } finally {
      setLoading(false);
      setRefreshing(false);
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
    try {
      await adminService.decideComplaint(selected.id, {
        status: nextStatus,
        justificativa_admin: justificativa.trim(),
      });
      pushToast(`Ocorrência #D-${String(selected.id).padStart(3, '0')} atualizada e auditada.`, 'success');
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
          <div style={{ width: 200, maxWidth: '100%' }}>
            <Select
              aria-label="Filtrar denúncias"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="">Todos os estados</option>
              <option value="ABERTA">Aberta</option>
              <option value="EM_ANALISE">Em análise</option>
              <option value="RESOLVIDA">Resolvida</option>
              <option value="ARQUIVADA">Arquivada</option>
            </Select>
          </div>
        </div>

        {refreshing && <RefreshingBar message="Atualizando denúncias..." />}

        <ErrorBanner message={error} />

        {loadError && !hasLoadedRef.current ? (
          <ErrorState error={loadError} onRetry={load} retrying={refreshing} />
        ) : loading ? (
          <BookingListSkeleton count={3} statusText="Carregando denúncias..." />
        ) : complaints.length === 0 ? (
          <EmptyState
            icon={<AlertIcon />}
            title="Nenhuma ocorrência encontrada"
            description="Não há denúncias registradas para este filtro."
          />
        ) : (
          <div className="stack">
            {complaints.map((c) => (
              <Card key={c.id} className="stack-sm">
                <div className="row between">
                  <div className="row" style={{ gap: 8 }}>
                    <strong>
                      #D-{String(c.id).padStart(3, '0')} · {c.motivo}
                    </strong>
                    <StatusBadge status={c.status} />
                  </div>
                  <Button size="sm" onClick={() => openModal(c)}>
                    Analisar ocorrência
                  </Button>
                </div>
                <p className="muted">{c.descricao}</p>
                <small>
                  Autor: <strong>{c.autor_nome}</strong> ({c.autor_perfil})
                  {c.denunciado_nome ? ` · Envolvido: ${c.denunciado_nome}` : ''}
                  {c.agendamento_id ? ` · Aula #${c.agendamento_id}` : ''} ·{' '}
                  {formatDateTime(c.criado_em)}
                </small>
                {c.justificativa_admin && (
                  <div className="note">
                    <strong>Parecer ({c.analisado_por_nome || 'Admin'}):</strong>{' '}
                    {c.justificativa_admin}
                  </div>
                )}
              </Card>
            ))}
          </div>
        )}

        <Modal
          open={Boolean(selected)}
          title={`Tratar denúncia #D-${selected ? String(selected.id).padStart(3, '0') : ''}`}
          onClose={() => setSelected(null)}
        >
          <form onSubmit={handleSave} className="stack">
            <FormField id="dc-st" label="Novo status" required>
              <Select
                id="dc-st"
                value={nextStatus}
                onChange={(e) => setNextStatus(e.target.value)}
              >
                <option value="ABERTA">Aberta</option>
                <option value="EM_ANALISE">Em análise</option>
                <option value="RESOLVIDA">Resolvida</option>
                <option value="ARQUIVADA">Arquivada</option>
              </Select>
            </FormField>

            <FormField id="dc-just" label="Justificativa administrativa" required>
              <textarea
                id="dc-just"
                required
                minLength={5}
                value={justificativa}
                onChange={(e) => setJustificativa(e.target.value)}
              />
            </FormField>

            <div className="row between">
              <Button variant="outline" onClick={() => setSelected(null)}>
                Cancelar
              </Button>
              <Button type="submit" loading={saving}>
                {saving ? 'Salvando...' : 'Salvar parecer'}
              </Button>
            </div>
          </form>
        </Modal>
      </div>
    </AppShell>
  );
}
