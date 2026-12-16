import React, { useCallback, useEffect, useState } from 'react';
import { AppShell } from '../../components/AppShell';
import { adminService, AdminInstructorItem } from '../../services/admin.service';
import { ApiError } from '../../services/api';
import { formatCurrency, formatDateOnly, LABELS_TIPO_DOC } from '../../utils/format';
import { StatusBadge } from '../../components/StatusBadge';
import { Modal } from '../../components/Modal';
import { EmptyState, ErrorBanner, LoadingState, SuccessBanner } from '../../components/Feedback';

export function AdminValidationPage() {
  const [instructors, setInstructors] = useState<AdminInstructorItem[]>([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [selected, setSelected] = useState<AdminInstructorItem | null>(null);
  const [decisaoStatus, setDecisaoStatus] = useState('APROVADO');
  const [justificativa, setJustificativa] = useState('');

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await adminService.listInstructors(statusFilter || undefined);
      setInstructors(res.instrutores);
      setError(null);
    } catch {
      setError('Erro ao carregar fila de instrutores.');
    } finally {
      setLoading(false);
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
    setSuccess(null);
    try {
      await adminService.decideInstructor(selected.id, {
        status_validacao: decisaoStatus,
        justificativa: justificativa.trim(),
      });
      setSuccess(
        `Decisão (${decisaoStatus}) registrada na auditoria para o instrutor ${selected.nome}.`
      );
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
          <select
            aria-label="Filtrar instrutores por situação"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            style={{ width: 220 }}
          >
            <option value="">Todas as situações</option>
            <option value="PENDENTE">Pendente</option>
            <option value="CORRECAO_SOLICITADA">Correção solicitada</option>
            <option value="APROVADO">Aprovado</option>
            <option value="RECUSADO">Recusado</option>
          </select>
        </div>

        <div className="note">
          A aprovação nesta tela refere-se exclusivamente à validação cadastral interna no protótipo
          acadêmico AutoConecta e não representa credenciamento oficial emitido por órgãos de
          trânsito.
        </div>

        <ErrorBanner message={error} />
        <SuccessBanner message={success} />

        {loading ? (
          <LoadingState message="Carregando cadastros profissionais..." />
        ) : instructors.length === 0 ? (
          <EmptyState
            title="Nenhum instrutor encontrado"
            description="Não existem instrutores no filtro selecionado."
          />
        ) : (
          <div className="stack">
            {instructors.map((inst) => (
              <article key={inst.id} className="panel stack-sm">
                <div className="row between">
                  <div>
                    <div className="row" style={{ gap: 8 }}>
                      <strong>
                        #I-{String(inst.id).padStart(3, '0')} • {inst.nome}
                      </strong>
                      <StatusBadge status={inst.status_validacao} />
                    </div>
                    <small>
                      {inst.email} • {inst.municipio} – {inst.uf} • {formatCurrency(inst.preco_hora)}
                      /h
                    </small>
                  </div>
                  <button
                    type="button"
                    className="btn btn-sm"
                    onClick={() => openAnalysis(inst)}
                  >
                    Analisar / Decidir
                  </button>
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
              </article>
            ))}
          </div>
        )}

        <Modal
          open={Boolean(selected)}
          title={`Análise profissional — ${selected?.nome || ''}`}
          onClose={() => setSelected(null)}
        >
          <form onSubmit={handleSubmitDecision} className="stack">
            <div className="form-group">
              <label className="form-label" htmlFor="adm-status">
                Decisão administrativa *
              </label>
              <select
                id="adm-status"
                value={decisaoStatus}
                onChange={(e) => setDecisaoStatus(e.target.value)}
              >
                <option value="APROVADO">Aprovar instrutor (libera agendamentos RN01)</option>
                <option value="CORRECAO_SOLICITADA">Solicitar correções documentais</option>
                <option value="RECUSADO">Recusar cadastro</option>
                <option value="PENDENTE">Retornar para pendente</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="adm-just">
                Justificativa da decisão * (registrada em auditoria)
              </label>
              <textarea
                id="adm-just"
                required
                minLength={5}
                placeholder="Informe o motivo da aprovação, solicitação de correção ou recusa..."
                value={justificativa}
                onChange={(e) => setJustificativa(e.target.value)}
              />
            </div>

            <div className="row">
              <button type="submit" className="btn" disabled={saving}>
                {saving ? 'Salvando decisão...' : 'Confirmar decisão'}
              </button>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setSelected(null)}
              >
                Cancelar
              </button>
            </div>
          </form>
        </Modal>
      </div>
    </AppShell>
  );
}
