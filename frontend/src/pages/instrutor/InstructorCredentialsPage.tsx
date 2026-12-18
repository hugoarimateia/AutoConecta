import React, { useCallback, useEffect, useState } from 'react';
import { AppShell } from '../../components/AppShell';
import { EmptyState, ErrorState, RefreshingBar, SuccessBanner } from '../../components/Feedback';
import { StatusBadge } from '../../components/StatusBadge';
import { Button, Card, DocumentsSkeleton, FormField, Input, Select } from '../../components/ui';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';
import { instructorService } from '../../services/instructor.service';
import { InstructorDocument } from '../../types';
import { ClassifiedError, classifyError } from '../../utils/errors';
import { formatDateOnly, LABELS_TIPO_DOC } from '../../utils/format';

export function InstructorCredentialsPage() {
  const { user, refreshUser } = useAuth();
  const { pushToast } = useToast();

  const [docs, setDocs] = useState<InstructorDocument[]>([]);
  const [authNum, setAuthNum] = useState(user?.autorizacao_numero || '');
  const [authVal, setAuthVal] = useState(
    user?.autorizacao_validade ? String(user.autorizacao_validade).slice(0, 10) : ''
  );
  const [tipoDoc, setTipoDoc] = useState('CREDENCIAL_INSTRUTOR');
  const [file, setFile] = useState<File | null>(null);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<ClassifiedError | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const loadDocs = useCallback(async (isRefresh = false) => {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    try {
      const res = await instructorService.listDocuments();
      setDocs(res.documentos);
      setError(null);
    } catch (err) {
      setError(classifyError(err, 'Erro ao carregar documentos enviados.'));
    } finally {
      setLoading(false);
      setRefreshing(false);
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
      pushToast('Autorização salva.', 'success');
    } catch (err) {
      setError(classifyError(err, 'Erro ao salvar credenciais.'));
    } finally {
      setBusy(false);
    }
  }

  async function handleUpload(e: React.FormEvent) {
    e.preventDefault();
    if (!file) {
      setError(
        classifyError(new Error('Selecione um arquivo (PDF, PNG, JPG ou TXT de até 5 MB).'))
      );
      return;
    }
    setBusy(true);
    setError(null);
    setSuccess(null);
    try {
      await instructorService.uploadDocument(tipoDoc, file);
      setFile(null);
      setSuccess('Documento demonstrativo enviado para o armazenamento privado!');
      pushToast('Documento enviado com segurança!', 'success');
      await loadDocs(docs.length > 0);
    } catch (err) {
      setError(classifyError(err, 'Erro no envio do documento.'));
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

        <ErrorState error={error} onRetry={() => loadDocs(docs.length > 0)} />
        <SuccessBanner message={success} />

        <div className="grid g2">
          <Card>
            <form onSubmit={handleSaveCredentials} className="stack">
              <h2>Autorização profissional</h2>
              <FormField id="cred-num" label="Número da autorização (demonstrativo)" required>
                <Input
                  id="cred-num"
                  type="text"
                  required
                  value={authNum}
                  onChange={(e) => setAuthNum(e.target.value)}
                />
              </FormField>

              <FormField id="cred-val" label="Data de validade" required>
                <Input
                  id="cred-val"
                  type="date"
                  required
                  value={authVal}
                  onChange={(e) => setAuthVal(e.target.value)}
                />
              </FormField>

              <small>
                Validade atual registrada:{' '}
                <strong>{formatDateOnly(user?.autorizacao_validade)}</strong>
              </small>

              <Button type="submit" loading={busy}>
                Salvar dados de autorização
              </Button>
            </form>
          </Card>

          <Card>
            <form onSubmit={handleUpload} className="stack">
              <h2>Enviar documento demonstrativo</h2>
              <FormField id="doc-tipo" label="Tipo do documento">
                <Select
                  id="doc-tipo"
                  value={tipoDoc}
                  onChange={(e) => setTipoDoc(e.target.value)}
                >
                  {Object.entries(LABELS_TIPO_DOC).map(([key, label]) => (
                    <option key={key} value={key}>
                      {label}
                    </option>
                  ))}
                </Select>
              </FormField>

              <FormField
                id="doc-file"
                label="Arquivo (PDF, PNG, JPG ou TXT — máx. 5 MB)"
                hint="Os arquivos são gravados em armazenamento privado protegido por autenticação. Utilize apenas documentos fictícios."
              >
                <Input
                  id="doc-file"
                  type="file"
                  accept=".pdf,.png,.jpg,.jpeg,.txt"
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                />
              </FormField>

              <Button type="submit" loading={busy} disabled={!file}>
                {busy ? 'Enviando...' : 'Enviar documento'}
              </Button>
            </form>
          </Card>
        </div>

        <Card className="stack">
          <h2>Documentos enviados ({docs.length})</h2>
          {refreshing && <RefreshingBar message="Atualizando documentos enviados..." />}
          {loading && docs.length === 0 ? (
            <DocumentsSkeleton />
          ) : docs.length === 0 ? (
            <EmptyState
              icon="file"
              title="Nenhum documento enviado"
              description="Envie sua credencial e CNH demonstrativa acima para análise administrativa."
            />
          ) : (
            <div className="table-wrapper" tabIndex={0} role="region" aria-label="Documentos enviados">
              <table className="table responsive-stack">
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
                      <td data-label="Tipo">
                        <strong>{LABELS_TIPO_DOC[doc.tipo] || doc.tipo}</strong>
                      </td>
                      <td data-label="Arquivo">
                        {doc.nome_original}
                        <br />
                        <small>{Math.max(1, Math.round(doc.tamanho_bytes / 1024))} KB</small>
                      </td>
                      <td data-label="Situação">
                        <StatusBadge status={doc.status} />
                      </td>
                      <td data-label="Observação">{doc.observacao_admin || '—'}</td>
                      <td data-label="Acesso privado">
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
        </Card>
      </div>
    </AppShell>
  );
}
