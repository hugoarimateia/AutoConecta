import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AppShell } from '../../components/AppShell';
import { EmptyState, ErrorBanner, ErrorState, RefreshingBar } from '../../components/Feedback';
import {
  CalendarIcon,
  CarIcon,
  CheckIcon,
  DocumentIcon,
  ShieldIcon,
  StarIcon,
  WalletIcon,
} from '../../components/Icons';
import { StatusBadge } from '../../components/StatusBadge';
import { Avatar, Badge, Button, Card, DashboardSkeleton, DashboardStat, Switch } from '../../components/ui';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';
import { ApiError } from '../../services/api';
import { bookingService } from '../../services/booking.service';
import { instructorService } from '../../services/instructor.service';
import { Booking, Vehicle } from '../../types';
import { formatCurrency, formatDateTime, LABELS_SERVICO } from '../../utils/format';

export function InstructorDashboardPage() {
  const { user, refreshUser } = useAuth();
  const { pushToast } = useToast();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [receitaBruta, setReceitaBruta] = useState(0);
  const [valorLiquido, setValorLiquido] = useState(0);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [toggling, setToggling] = useState(false);
  const [loadError, setLoadError] = useState<unknown | null>(null);
  const [error, setError] = useState<string | null>(null);
  const hasLoadedRef = useRef(false);

  const load = useCallback(async () => {
    if (hasLoadedRef.current) setRefreshing(true);
    else setLoading(true);
    try {
      const [bookRes, payRes, vehRes] = await Promise.all([
        bookingService.list(),
        bookingService.listPayments(),
        instructorService.listVehicles(),
      ]);
      hasLoadedRef.current = true;
      setBookings(bookRes.agendamentos);
      setVehicles(vehRes.veiculos);
      if (payRes.resumo) {
        setReceitaBruta(payRes.resumo.receita_bruta);
        setValorLiquido(payRes.resumo.valor_liquido);
      }
      setLoadError(null);
    } catch (err) {
      setLoadError(err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function handleQuickDecision(id: number, acao: 'CONFIRMAR' | 'RECUSAR') {
    setBusyId(id);
    setError(null);
    try {
      await bookingService.updateStatus(id, acao);
      const msg =
        acao === 'CONFIRMAR'
          ? `Agendamento #${id} confirmado com sucesso.`
          : `Agendamento #${id} recusado.`;
      pushToast(msg, acao === 'CONFIRMAR' ? 'success' : 'info');
      await load();
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Erro ao atualizar solicitação.');
    } finally {
      setBusyId(null);
    }
  }

  async function handleToggleAvailability() {
    setToggling(true);
    setError(null);
    try {
      const nextValue = !Boolean(user?.aceita_solicitacoes);
      await instructorService.updateMyProfessionalProfile({ aceita_solicitacoes: nextValue });
      await refreshUser();
      const msg = nextValue
        ? 'Você está disponível para receber novas solicitações.'
        : 'Recebimento de novas solicitações pausado.';
      pushToast(msg, 'info');
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Erro ao alterar disponibilidade.');
    } finally {
      setToggling(false);
    }
  }

  const pendingRequests = bookings.filter((b) => b.status === 'SOLICITADO');
  const nextConfirmedLesson = bookings.find((b) => b.status === 'CONFIRMADO');
  const confirmedCount = bookings.filter((b) => b.status === 'CONFIRMADO').length;
  const completedCount = bookings.filter((b) => b.status === 'CONCLUIDO').length;
  const primaryVehicle = vehicles[0];

  return (
    <AppShell sectionTitle="Painel do instrutor">
      <div className="stack">
        {user?.status_validacao !== 'APROVADO' && (
          <div className="note row between" style={{ alignItems: 'center' }}>
            <div>
              <strong>Situação profissional ({user?.status_validacao || 'PENDENTE'}):</strong>{' '}
              Pela regra RN01, instrutores em análise, correção solicitada ou recusados não
              aparecem na busca pública nem recebem novas solicitações até aprovação
              administrativa.
              {user?.justificativa_validacao ? ` — Parecer: ${user.justificativa_validacao}` : ''}
            </div>
            <Link to="/instrutor/credenciais" className="btn btn-sm">
              Verificar credenciais ›
            </Link>
          </div>
        )}

        <Card elevated className="row between" style={{ alignItems: 'flex-start' }}>
          <div className="row">
            <Avatar name={user?.nome} size="lg" />
            <div>
              <div className="row" style={{ gap: 8 }}>
                <h1>{user?.nome}</h1>
                <StatusBadge
                  status={user?.status_validacao || 'PENDENTE'}
                  labelOverride={
                    user?.status_validacao === 'APROVADO' ? 'Instrutor Verificado' : undefined
                  }
                />
              </div>
              <div className="row" style={{ marginTop: 4, gap: 8 }}>
                <span className="yellow row" style={{ gap: 4 }}>
                  <StarIcon filled />{' '}
                  <strong>
                    {Number(user?.nota_media || 0) > 0
                      ? Number(user?.nota_media).toFixed(1)
                      : 'Sem avaliações'}
                  </strong>
                </span>
                <small>({user?.total_avaliacoes || 0} avaliações)</small>
                <small>
                  · {user?.municipio} – {user?.uf}
                </small>
              </div>
            </div>
          </div>

          <Switch
            checked={Boolean(user?.aceita_solicitacoes)}
            disabled={toggling}
            onChange={handleToggleAvailability}
            label="Disponível para solicitações"
          />
        </Card>

        {refreshing && <RefreshingBar message="Atualizando painel do instrutor..." />}

        <ErrorBanner message={error} />

        {loadError && !hasLoadedRef.current ? (
          <ErrorState error={loadError} onRetry={load} retrying={refreshing} />
        ) : loading ? (
          <DashboardSkeleton variant="instrutor" statusText="Carregando painel do instrutor..." />
        ) : (
          <>
            {nextConfirmedLesson && (
              <Card className="stack-sm ac-reveal" style={{ borderLeft: '4px solid var(--accent)' }}>
                <div className="row between">
                  <div className="eyebrow yellow">Próxima aula confirmada</div>
                  <StatusBadge status={nextConfirmedLesson.status} />
                </div>
                <div className="row between">
                  <div className="stack-sm" style={{ gap: 2 }}>
                    <strong>
                      {LABELS_SERVICO[nextConfirmedLesson.tipo_servico] || nextConfirmedLesson.tipo_servico} com{' '}
                      {nextConfirmedLesson.candidato_nome}
                    </strong>
                    <small>
                      {formatDateTime(nextConfirmedLesson.data_hora)} · {nextConfirmedLesson.ponto_encontro}
                    </small>
                  </div>
                  <div className="row">
                    <Link to={`/instrutor/aulas?agendamento=${nextConfirmedLesson.id}`} className="btn btn-sm">
                      Registrar aula
                    </Link>
                    <Link to={`/instrutor/mensagens?agendamento=${nextConfirmedLesson.id}`} className="btn btn-outline btn-sm">
                      Chat
                    </Link>
                  </div>
                </div>
              </Card>
            )}
            <div className="grid g4">
              <DashboardStat
                label="Ganhos líquidos (demo)"
                value={formatCurrency(valorLiquido)}
                hint={`Bruto: ${formatCurrency(receitaBruta)}`}
                icon={<WalletIcon />}
                accent
              />
              <DashboardStat
                label="Solicitações pendentes"
                value={pendingRequests.length}
                hint="Aguardando sua decisão"
                icon={<CalendarIcon />}
              />
              <DashboardStat
                label="Aulas confirmadas"
                value={confirmedCount}
                hint="Prontas para execução"
                icon={<CheckIcon />}
              />
              <DashboardStat
                label="Aulas concluídas"
                value={completedCount}
                hint="Com relatório registrado"
                icon={<DocumentIcon />}
              />
            </div>

            <div className="grid g4">
              <Link to="/instrutor/disponibilidade" className="ac-card interactive row">
                <CalendarIcon className="ico yellow" />
                <div>
                  <strong>Minha agenda</strong>
                  <br />
                  <small>Horários semanais</small>
                </div>
              </Link>
              <Link to="/instrutor/veiculos" className="ac-card interactive row">
                <CarIcon className="ico yellow" />
                <div>
                  <strong>Meus veículos</strong>
                  <br />
                  <small>{vehicles.length} cadastrado(s)</small>
                </div>
              </Link>
              <Link to="/instrutor/credenciais" className="ac-card interactive row">
                <ShieldIcon className="ico yellow" />
                <div>
                  <strong>Credenciais</strong>
                  <br />
                  <small>Documentos e validade</small>
                </div>
              </Link>
              <Link to="/instrutor/financeiro" className="ac-card interactive row">
                <WalletIcon className="ico yellow" />
                <div>
                  <strong>Financeiro</strong>
                  <br />
                  <small>Repasses demonstrativos</small>
                </div>
              </Link>
            </div>

            <div className="grid g-asym">
              <Card className="stack">
                <div className="row between">
                  <h2>Solicitações de aulas</h2>
                  <Link to="/instrutor/agenda" className="btn btn-ghost btn-sm">
                    Ver todas ›
                  </Link>
                </div>
                {pendingRequests.length === 0 ? (
                  <EmptyState
                    compact
                    icon={<CalendarIcon />}
                    title="Sem solicitações pendentes"
                    description="Novos pedidos de agendamento de candidatos aparecerão aqui."
                    action={
                      <Link to="/instrutor/disponibilidade" className="btn btn-outline btn-sm">
                        Revisar horários
                      </Link>
                    }
                  />
                ) : (
                  <div className="stack-sm">
                    {pendingRequests.map((req) => (
                      <Card key={req.id} elevated className="stack-sm">
                        <div className="row between">
                          <div className="row">
                            <Avatar name={req.candidato_nome} />
                            <div>
                              <strong>{req.candidato_nome}</strong>
                              <br />
                              <small>
                                {LABELS_SERVICO[req.tipo_servico] || req.tipo_servico} ·{' '}
                                {formatDateTime(req.data_hora)} ({req.duracao_minutos} min)
                              </small>
                            </div>
                          </div>
                          <strong className="number">{formatCurrency(req.preco_contratado)}</strong>
                        </div>
                        <small>Ponto de encontro: {req.ponto_encontro}</small>
                        <div className="row">
                          <Button
                            size="sm"
                            loading={busyId === req.id}
                            disabled={busyId === req.id}
                            onClick={() => handleQuickDecision(req.id, 'CONFIRMAR')}
                          >
                            Aceitar
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            disabled={busyId === req.id}
                            onClick={() => handleQuickDecision(req.id, 'RECUSAR')}
                          >
                            Recusar
                          </Button>
                          <Link to="/instrutor/agenda" className="btn btn-outline btn-sm">
                            Propor reagendamento
                          </Link>
                        </div>
                      </Card>
                    ))}
                  </div>
                )}
              </Card>

              <Card className="stack">
                <div className="row between">
                  <h2>Seu veículo principal</h2>
                  <Link to="/instrutor/veiculos" className="btn btn-ghost btn-sm">
                    Gerenciar ›
                  </Link>
                </div>
                {primaryVehicle ? (
                  <Card elevated className="stack-sm">
                    <div className="row between">
                      <strong>{primaryVehicle.modelo}</strong>
                      <Badge tone="success">Ativo</Badge>
                    </div>
                    <small>
                      {primaryVehicle.ano} · Placa {primaryVehicle.placa} · Câmbio{' '}
                      {primaryVehicle.cambio}
                    </small>
                    {primaryVehicle.documento_info && (
                      <small className="green">{primaryVehicle.documento_info}</small>
                    )}
                  </Card>
                ) : (
                  <p className="muted">
                    Nenhum veículo próprio ativo cadastrado.{' '}
                    {Boolean(user?.atende_sem_veiculo)
                      ? 'Modo sem veículo próprio habilitado.'
                      : 'Cadastre um veículo ou habilite atendimento no veículo do aluno.'}
                  </p>
                )}

                <div className="line" />
                <div className="row between">
                  <strong>Registrar aulas confirmadas</strong>
                  <Link to="/instrutor/aulas" className="btn btn-outline btn-sm">
                    Abrir registros
                  </Link>
                </div>
              </Card>
            </div>
          </>
        )}
      </div>
    </AppShell>
  );
}
