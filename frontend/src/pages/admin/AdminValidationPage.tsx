import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AppShell } from '../../components/AppShell';
import { EmptyState, ErrorBanner, ErrorState, RefreshingBar } from '../../components/Feedback';
import { ShieldIcon } from '../../components/Icons';
import { Modal } from '../../components/Modal';
import { StatusBadge } from '../../components/StatusBadge';
import { BookingListSkeleton, Button, Card, FormField, Select } from '../../components/ui';
import { useToast } from '../../contexts/ToastContext';
import { adminService, AdminInstructorItem } from '../../services/admin.service';
import { ApiError } from '../../services/api';
import { formatCurrency, formatDateOnly, LABELS_TIPO_DOC } from '../../utils/format';

export function AdminValidationPage() {
  const { pushToast } = useToast();
  const [instructors, setInstructors] = useState<AdminInstructorItem[]>([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [selected, setSelected] = useState<AdminInstructorItem | null>(null);
  const [decisaoStatus, setDecisaoStatus] = useState('APROVADO');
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
      const res = await adminService.listInstructors(statusFilter || undefined);
      hasLoadedRef.current = true;
      setInstructors(res.instrutores);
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

  function openAnalysis(inst: AdminInstructorItem) {
    setSelected(inst);
    setDecisaoStatus(inst.status_validacao === 'PENDENTE' ? 'APROVADO' : inst.status_validacao);
    setJustificativa(inst.justificativa_validacao || '');
  }

  async function handleSubmitDecision(e: React.FormEvent) {
    e.preventDefault();
    if (!selected) return;
    setSaving(true);
    setError(null);
    try {
      await adminService.decideInstructor(selected.id, {
        status_validacao: decisaoStatus,
        justificativa: justificativa.trim(),
      });
      pushToast(`Decisão (${decisaoStatus}) registrada para ${selected.nome}.`, 'success');
      setSelected(null);
      await load();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Erro ao registrar decisão.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <AppShell sectionTitle="Validação profissional">
      <div className="stack">
        <div className="row between">
          <div>
            <h1>Validação profissional</h1>
            <p className="muted" style={{ marginTop: 4 }}>
              Analise credenciais, documentos privados e registre decisões auditadas (US14 / RN01).
            </p>
          </div>
          <div style={{ width: 220, maxWidth: '100%' }}>
            <Select
              aria-label="Filtrar instrutores por situação"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="">Todas as situações</option>
              <option value="PENDENTE">Pendente</option>
              <option value="CORRECAO_SOLICITADA">Correção solicitada</option>
              <option value="APROVADO">Aprovado</option>
              <option value="RECUSADO">Recusado</option>
            </Select>
          </div>
        </div>

        <div className="note">
          A aprovação nesta tela refere-se exclusivamente à validação cadastral interna no
          AutoConecta e não representa credenciamento oficial emitido por órgãos de trânsito.
        </div>

        {refreshing && <RefreshingBar message="Atualizando fila de validação..." />}

        <ErrorBanner message={error} />

        {loadError && !hasLoadedRef.current ? (
          <ErrorState error={loadError} onRetry={load} retrying={refreshing} />
        ) : loading ? (
          <BookingListSkeleton count={3} statusText="Carregando cadastros profissionais..." />
        ) : instructors.length === 0 ? (
          <EmptyState
            icon={<ShieldIcon />}
            title="Nenhum instrutor encontrado"
            description="Não existem instrutores no filtro selecionado."
          />
        ) : (
          <div className="stack">
            {instructors.map((inst) => (
              <Card key={inst.id} className="stack-sm">
                <div className="row between">
                  <div>
                    <div className="row" style={{ gap: 8 }}>
                      <strong>
                        #I-{String(inst.id).padStart(3, '0')} · {inst.nome}
                      </strong>
                      <StatusBadge status={inst.status_validacao} />
                    </div>
                    <small>
                      {inst.email} · {inst.municipio} – {inst.uf} ·{' '}
                      {formatCurrency(inst.preco_hora)}/h
                    </small>
                  </div>
                  <Button size="sm" onClick={() => openAnalysis(inst)}>
                    Analisar / Decidir
                  </Button>
                </div>

                <div className="row" style={{ gap: 16 }}>
                  <small>
                    Autorização demo: <strong>{inst.autorizacao_numero || 'Não informada'}</strong>
                  </small>
                  <small>
                    Validade: <strong>{formatDateOnly(inst.autorizacao_validade)}</strong>
                  </small>
                  <small>Documentos enviados: {inst.documentos.length}</small>
                </div>

                {inst.documentos.length > 0 && (
                  <div className="row" style={{ gap: 8 }}>
                    {inst.documentos.map((doc) => (
                      <a
                        key={doc.id}
                        href={`/api/documentos/${doc.id}/download`}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-outline btn-sm"
                      >
                        {LABELS_TIPO_DOC[doc.tipo] || doc.tipo} ({doc.nome_original})
                      </a>
                    ))}
                  </div>
                )}

                {inst.justificativa_validacao && (
                  <small className="muted">
                    Último parecer: <em>{inst.justificativa_validacao}</em>
                  </small>
                )}
              </Card>
            ))}
          </div>
        )}

        <Modal
          open={Boolean(selected)}
          title={`Análise profissional — ${selected?.nome || ''}`}
          onClose={() => setSelected(null)}
        >
          <form onSubmit={handleSubmitDecision} className="stack">
            <FormField id="adm-status" label="Decisão administrativa" required>
              <Select
                id="adm-status"
                value={decisaoStatus}
                onChange={(e) => setDecisaoStatus(e.target.value)}
              >
                <option value="APROVADO">Aprovar instrutor (libera agendamentos RN01)</option>
                <option value="CORRECAO_SOLICITADA">Solicitar correções documentais</option>
                <option value="RECUSADO">Recusar cadastro</option>
                <option value="PENDENTE">Retornar para pendente</option>
              </Select>
            </FormField>

            <FormField
              id="adm-just"
              label="Justificativa da decisão (registrada em auditoria)"
              required
            >
              <textarea
                id="adm-just"
                required
                minLength={5}
                placeholder="Informe o motivo da aprovação, solicitação de correção ou recusa..."
                value={justificativa}
                onChange={(e) => setJustificativa(e.target.value)}
              />
            </FormField>

            <div className="row between">
              <Button variant="outline" onClick={() => setSelected(null)}>
                Cancelar
              </Button>
              <Button type="submit" loading={saving}>
                {saving ? 'Registrando...' : 'Salvar decisão'}
              </Button>
            </div>
          </form>
        </Modal>
      </div>
    </AppShell>
  );
}
