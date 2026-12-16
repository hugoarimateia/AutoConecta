import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AppShell } from '../../components/AppShell';
import { useAuth } from '../../contexts/AuthContext';
import { bookingService } from '../../services/booking.service';
import { instructorService } from '../../services/instructor.service';
import { Booking, Vehicle } from '../../types';
import { ApiError } from '../../services/api';
import { formatCurrency, formatDateTime, getInitials, LABELS_SERVICO } from '../../utils/format';
import { StatusBadge } from '../../components/StatusBadge';
import { ErrorBanner, LoadingState, SuccessBanner } from '../../components/Feedback';
import { CalendarIcon, CarIcon, ShieldIcon, StarIcon, WalletIcon } from '../../components/Icons';

export function InstructorDashboardPage() {
  const { user, refreshUser } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [receitaBruta, setReceitaBruta] = useState(0);
  const [valorLiquido, setValorLiquido] = useState(0);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<number | null>(null);
  const [toggling, setToggling] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [bookRes, payRes, vehRes] = await Promise.all([
        bookingService.list(),
        bookingService.listPayments(),
        instructorService.listVehicles(),
      ]);
      setBookings(bookRes.agendamentos);
      setVehicles(vehRes.veiculos);
      setReceitaBruta(payRes.resumo?.receita_bruta ?? 0);
      setValorLiquido(payRes.resumo?.valor_liquido ?? 0);
      setError(null);
    } catch {
      setError('Erro ao carregar dados do painel do instrutor.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function handleQuickDecision(id: number, acao: 'CONFIRMAR' | 'RECUSAR') {
    setBusyId(id);
    setError(null);
    setSuccess(null);
    try {
      await bookingService.updateStatus(id, acao);
      setSuccess(
        acao === 'CONFIRMAR'
          ? `Solicitação #${id} confirmada na sua agenda!`
          : `Solicitação #${id} recusada.`
      );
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
      setSuccess(
        nextValue
          ? 'Você está disponível para receber novas solicitações.'
          : 'Novas solicitações pausadas temporariamente.'
      );
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Erro ao atualizar disponibilidade.');
    } finally {
      setToggling(false);
    }
  }

  const pendingRequests = bookings.filter((b) => b.status === 'SOLICITADO');
  const confirmedCount = bookings.filter((b) => b.status === 'CONFIRMADO').length;
  const completedCount = bookings.filter((b) => b.status === 'CONCLUIDO').length;
  const primaryVehicle = vehicles.find((v) => Boolean(v.ativo));

  return (
    <AppShell sectionTitle="Início">
      <div className="stack">
        {user?.status_validacao !== 'APROVADO' && (
          <div className="note">
            <strong>Situação profissional ({user?.status_validacao}):</strong> Pela regra RN01,
            seu perfil somente aparece nas buscas e recebe novos agendamentos após aprovação
            administrativa e autorização dentro da validade.{' '}
            <Link to="/instrutor/credenciais">Verificar credenciais e documentos ›</Link>
          </div>
        )}

        <div className="panel">
          <div className="row between" style={{ alignItems: 'flex-start' }}>
            <div className="row">
              <span className="avatar avatar-lg">{getInitials(user?.nome)}</span>
              <div>
                <div className="row" style={{ gap: 8 }}>
                  <h1>{user?.nome}</h1>
                  <StatusBadge
                    status={user?.status_validacao || 'PENDENTE'}
                    labelOverride={
                      user?.status_validacao === 'APROVADO'
                        ? 'Instrutor Verificado'
                        : undefined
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
                    • {user?.municipio} – {user?.uf}
                  </small>
                </div>
              </div>
            </div>

            <div className="row">
              <label className="row" style={{ cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={Boolean(user?.aceita_solicitacoes)}
                  disabled={toggling}
                  onChange={handleToggleAvailability}
                />
                <span>Disponível para solicitações</span>
              </label>
            </div>
          </div>
        </div>

        <ErrorBanner message={error} />
        <SuccessBanner message={success} />

        {loading ? (
          <LoadingState message="Carregando painel do instrutor..." />
        ) : (
          <>
            <div className="grid g4">
              <div className="panel">
                <div className="muted">Ganhos líquidos (demo)</div>
                <div className="metric number yellow">{formatCurrency(valorLiquido)}</div>
                <small>Bruto: {formatCurrency(receitaBruta)}</small>
              </div>
              <div className="panel">
                <div className="muted">Solicitações pendentes</div>
                <div className="metric">{pendingRequests.length}</div>
                <small>Aguardando sua decisão</small>
              </div>
              <div className="panel">
                <div className="muted">Aulas confirmadas</div>
                <div className="metric">{confirmedCount}</div>
                <small>Prontas para execução</small>
              </div>
              <div className="panel">
                <div className="muted">Aulas concluídas</div>
                <div className="metric">{completedCount}</div>
                <small>Com relatório registrado</small>
              </div>
            </div>

            <div className="grid g4">
              <Link to="/instrutor/disponibilidade" className="panel-compact row">
                <CalendarIcon />
                <div>
                  <strong>Minha agenda</strong>
                  <br />
                  <small>Horários semanais</small>
                </div>
              </Link>
              <Link to="/instrutor/veiculos" className="panel-compact row">
                <CarIcon />
                <div>
                  <strong>Meus veículos</strong>
                  <br />
                  <small>{vehicles.length} cadastrado(s)</small>
                </div>
              </Link>
              <Link to="/instrutor/credenciais" className="panel-compact row">
                <ShieldIcon />
                <div>
                  <strong>Credenciais</strong>
                  <br />
                  <small>Documentos e validade</small>
                </div>
              </Link>
              <Link to="/instrutor/financeiro" className="panel-compact row">
                <WalletIcon />
                <div>
                  <strong>Financeiro</strong>
                  <br />
                  <small>Repasses demonstrativos</small>
                </div>
              </Link>
            </div>

            <div className="grid g-asym">
              <div className="panel stack">
                <div className="row between">
                  <h2>Solicitações de aulas</h2>
                  <Link to="/instrutor/agenda" className="yellow" style={{ fontSize: 13 }}>
                    Ver todas ›
                  </Link>
                </div>
                {pendingRequests.length === 0 ? (
                  <p className="muted">Nenhuma solicitação aguardando resposta no momento.</p>
                ) : (
                  pendingRequests.map((req) => (
                    <div key={req.id} className="panel-compact stack-sm">
                      <div className="row between">
                        <div className="row">
                          <span className="avatar">{getInitials(req.candidato_nome)}</span>
                          <div>
                            <strong>{req.candidato_nome}</strong>
                            <br />
                            <small>
                              {LABELS_SERVICO[req.tipo_servico] || req.tipo_servico} •{' '}
                              {formatDateTime(req.data_hora)} ({req.duracao_minutos} min)
                            </small>
                          </div>
                        </div>
                        <strong className="number">{formatCurrency(req.preco_contratado)}</strong>
                      </div>
                      <small>Ponto de encontro: {req.ponto_encontro}</small>
                      <div className="row">
                        <button
                          type="button"
                          className="btn btn-sm"
                          disabled={busyId === req.id}
                          onClick={() => handleQuickDecision(req.id, 'CONFIRMAR')}
                        >
                          Aceitar
                        </button>
                        <button
                          type="button"
                          className="btn btn-outline btn-sm"
                          disabled={busyId === req.id}
                          onClick={() => handleQuickDecision(req.id, 'RECUSAR')}
                        >
                          Recusar
                        </button>
                        <Link to="/instrutor/agenda" className="btn btn-outline btn-sm">
                          Propor reagendamento
                        </Link>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="panel stack">
                <div className="row between">
                  <h2>Seu veículo principal</h2>
                  <Link to="/instrutor/veiculos" className="yellow" style={{ fontSize: 13 }}>
                    Gerenciar ›
                  </Link>
                </div>
                {primaryVehicle ? (
                  <div className="panel-compact stack-sm">
                    <div className="row between">
                      <strong>{primaryVehicle.modelo}</strong>
                      <span className="chip ok">Ativo</span>
                    </div>
                    <small>
                      {primaryVehicle.ano} • Placa {primaryVehicle.placa} • Câmbio{' '}
                      {primaryVehicle.cambio}
                    </small>
                    {primaryVehicle.documento_info && (
                      <small className="green">{primaryVehicle.documento_info}</small>
                    )}
                  </div>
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
              </div>
            </div>
          </>
        )}
      </div>
    </AppShell>
  );
}
