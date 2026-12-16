import React, { useCallback, useEffect, useState } from 'react';
import { AppShell } from '../../components/AppShell';
import { useAuth } from '../../contexts/AuthContext';
import { instructorService } from '../../services/instructor.service';
import { InstructorDocument } from '../../types';
import { ApiError } from '../../services/api';
import { formatDateOnly, LABELS_TIPO_DOC } from '../../utils/format';
import { StatusBadge } from '../../components/StatusBadge';
import { EmptyState, ErrorBanner, LoadingState, SuccessBanner } from '../../components/Feedback';

export function InstructorCredentialsPage() {
  const { user, refreshUser } = useAuth();

  const [docs, setDocs] = useState<InstructorDocument[]>([]);
  const [authNum, setAuthNum] = useState(user?.autorizacao_numero || '');
  const [authVal, setAuthVal] = useState(
    user?.autorizacao_validade ? String(user.autorizacao_validade).slice(0, 10) : ''
  );
  const [tipoDoc, setTipoDoc] = useState('CREDENCIAL_INSTRUTOR');
  const [file, setFile] = useState<File | null>(null);

  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const loadDocs = useCallback(async () => {
    setLoading(true);
    try {
      const res = await instructorService.listDocuments();
      setDocs(res.documentos);
      setError(null);
    } catch {
      setError('Erro ao carregar documentos enviados.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDocs();
  }, [loadDocs]);

  async function handleSaveCredentials(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    setSuccess(null);
    try {
      await instructorService.updateMyProfessionalProfile({
        autorizacao_numero: authNum.trim(),
        autorizacao_validade: authVal,
      });
      await refreshUser();
      setSuccess('Dados de autorização profissional atualizados.');
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Erro ao salvar credenciais.');
    } finally {
      setBusy(false);
    }
  }

  async function handleUpload(e: React.FormEvent) {
    e.preventDefault();
    if (!file) {
      setError('Selecione um arquivo (PDF, PNG, JPG ou TXT de até 5 MB).');
      return;
    }
    setBusy(true);
    setError(null);
    setSuccess(null);
    try {
      await instructorService.uploadDocument(tipoDoc, file);
      setFile(null);
      setSuccess('Documento demonstrativo enviado para o armazenamento privado!');
      await loadDocs();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Erro no envio do documento.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <AppShell sectionTitle="Credenciais e documentos">
      <div className="stack">
        <div className="row between">
          <div>
            <h1>Credenciais e documentos</h1>
            <p className="muted" style={{ marginTop: 4 }}>
              Acompanhe sua situação de validação profissional e envie documentos demonstrativos
              (US08 / RN01).
            </p>
          </div>
          <StatusBadge status={user?.status_validacao || 'PENDENTE'} />
        </div>

        {user?.justificativa_validacao && (
          <div className="note">
            <strong>Parecer administrativo atual:</strong> {user.justificativa_validacao}
          </div>
        )}

        <ErrorBanner message={error} />
        <SuccessBanner message={success} />

        <div className="grid g2">
          <form onSubmit={handleSaveCredentials} className="panel stack">
            <h2>Autorização profissional</h2>
            <div className="form-group">
              <label className="form-label" htmlFor="cred-num">
                Número da autorização (demonstrativo)
              </label>
              <input
                id="cred-num"
                type="text"
                required
                value={authNum}
                onChange={(e) => setAuthNum(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="cred-val">
                Data de validade *
              </label>
              <input
                id="cred-val"
                type="date"
                required
                value={authVal}
                onChange={(e) => setAuthVal(e.target.value)}
              />
            </div>

            <small>
              Validade atual registrada: <strong>{formatDateOnly(user?.autorizacao_validade)}</strong>
            </small>

            <button type="submit" className="btn" disabled={busy}>
              Salvar dados de autorização
            </button>
          </form>

          <form onSubmit={handleUpload} className="panel stack">
            <h2>Enviar documento demonstrativo</h2>
            <div className="form-group">
              <label className="form-label" htmlFor="doc-tipo">
                Tipo do documento
              </label>
              <select
                id="doc-tipo"
                value={tipoDoc}
                onChange={(e) => setTipoDoc(e.target.value)}
              >
                {Object.entries(LABELS_TIPO_DOC).map(([key, label]) => (
                  <option key={key} value={key}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="doc-file">
                Arquivo (PDF, PNG, JPG ou TXT — máx. 5 MB)
              </label>
              <input
                id="doc-file"
                type="file"
                accept=".pdf,.png,.jpg,.jpeg,.txt"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
              />
            </div>

            <small>
              Os arquivos são gravados em diretório local privado e protegidos por autenticação.
              Utilize apenas documentos fictícios neste ambiente acadêmico.
            </small>

            <button type="submit" className="btn" disabled={busy || !file}>
              {busy ? 'Enviando...' : 'Enviar documento'}
            </button>
          </form>
        </div>

        <div className="panel stack">
          <h2>Documentos enviados ({docs.length})</h2>
          {loading ? (
            <LoadingState message="Carregando documentos..." />
          ) : docs.length === 0 ? (
            <EmptyState
              title="Nenhum documento enviado"
              description="Envie sua credencial e CNH demonstrativa acima para análise administrativa."
            />
          ) : (
            <div className="table-wrapper" tabIndex={0}>
              <table className="table">
                <thead>
                  <tr>
                    <th scope="col">Tipo</th>
                    <th scope="col">Arquivo</th>
                    <th scope="col">Situação</th>
                    <th scope="col">Observação</th>
                    <th scope="col">Acesso privado</th>
                  </tr>
                </thead>
                <tbody>
                  {docs.map((doc) => (
                    <tr key={doc.id}>
                      <td>
                        <strong>{LABELS_TIPO_DOC[doc.tipo] || doc.tipo}</strong>
                      </td>
                      <td>
                        {doc.nome_original}
                        <br />
                        <small>{Math.max(1, Math.round(doc.tamanho_bytes / 1024))} KB</small>
                      </td>
                      <td>
                        <StatusBadge status={doc.status} />
                      </td>
                      <td>{doc.observacao_admin || '—'}</td>
                      <td>
                        <a
                          href={`/api/documentos/${doc.id}/download`}
                          target="_blank"
                          rel="noreferrer"
                          className="btn btn-outline btn-sm"
                        >
                          Visualizar
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}
