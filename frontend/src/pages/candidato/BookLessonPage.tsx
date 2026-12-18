import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AppShell } from '../../components/AppShell';
import { ErrorBanner, ErrorState } from '../../components/Feedback';
import { BookingListSkeleton, Button, Card, FormField, Input, Select, Stepper } from '../../components/ui';
import { useToast } from '../../contexts/ToastContext';
import { ApiError } from '../../services/api';
import { bookingService } from '../../services/booking.service';
import { instructorService } from '../../services/instructor.service';
import { InstructorDetail } from '../../types';
import { DIAS_CURTOS, formatCurrency, LABELS_SERVICO, toSqlDateString } from '../../utils/format';

const STEPS = ['Serviço e veículo', 'Data e horário', 'Ponto e confirmação'];

export function BookLessonPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { pushToast } = useToast();

  const [step, setStep] = useState(0);
  const [instructor, setInstructor] = useState<InstructorDetail | null>(null);
  const [tipoServico, setTipoServico] = useState('AULA_AVULSA');
  const [duracao, setDuracao] = useState(60);
  const [veiculoId, setVeiculoId] = useState<string>('');
  const [selectedDate, setSelectedDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return toSqlDateString(d);
  });
  const [slots, setSlots] = useState<Array<{ hora_inicio: string; hora_fim: string; disponivel: boolean }>>([]);
  const [selectedSlot, setSelectedSlot] = useState('');
  const [pontoEncontro, setPontoEncontro] = useState('');

  const [loading, setLoading] = useState(true);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [loadError, setLoadError] = useState<unknown | null>(null);
  const [error, setError] = useState<string | null>(null);

  const upcomingDays = useMemo(() => {
    const list: Array<{ iso: string; dayShort: string; dayNum: string }> = [];
    const base = new Date();
    for (let i = 1; i <= 7; i++) {
      const d = new Date(base);
      d.setDate(base.getDate() + i);
      list.push({
        iso: toSqlDateString(d),
        dayShort: DIAS_CURTOS[d.getDay()],
        dayNum: `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`,
      });
    }
    return list;
  }, []);

  const loadInstructor = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const res = await instructorService.getPublicProfile(Number(id));
      setInstructor(res.instrutor);
      if (res.instrutor.veiculos.length > 0) {
        setVeiculoId(String(res.instrutor.veiculos[0].id));
      }
      setPontoEncontro(`${res.instrutor.regiao_atuacao} (${res.instrutor.municipio})`);
    } catch (err) {
      setLoadError(err);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    void loadInstructor();
  }, [loadInstructor]);

  useEffect(() => {
    async function loadSlots() {
      if (!id || !selectedDate) return;
      setLoadingSlots(true);
      try {
        const res = await instructorService.getSlots(Number(id), selectedDate, duracao);
        setSlots(res.slots);
        const firstFree = res.slots.find((s) => s.disponivel);
        setSelectedSlot(firstFree ? firstFree.hora_inicio : '');
      } catch {
        setSlots([]);
      } finally {
        setLoadingSlots(false);
      }
    }
    loadSlots();
  }, [id, selectedDate, duracao]);

  const estimatedTotal = instructor
    ? Number(((Number(instructor.preco_hora) * duracao) / 60).toFixed(2))
    : 0;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!instructor) return;
    if (step === 0) {
      setStep(1);
      return;
    }
    if (step === 1) {
      if (!selectedSlot) {
        setError('Selecione um horário disponível antes de avançar.');
        return;
      }
      setError(null);
      setStep(2);
      return;
    }

    setError(null);
    setSubmitting(true);
    try {
      await bookingService.create({
        instrutor_id: instructor.id,
        veiculo_id: veiculoId ? Number(veiculoId) : null,
        data_hora: `${selectedDate} ${selectedSlot}:00`,
        duracao_minutos: duracao,
        tipo_servico: tipoServico,
        ponto_encontro: pontoEncontro.trim(),
      });
      pushToast('Solicitação de aula enviada com sucesso!', 'success');
      navigate('/candidato/aulas', { state: { created: true } });
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Não foi possível criar o agendamento.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AppShell sectionTitle="Agendar aula">
      <div className="stack">
        <div className="row between">
          <div>
            <h1>Agendar aula</h1>
            <p className="muted" style={{ marginTop: 4 }}>
              Configure serviço, horário sem conflito e ponto de encontro em 3 etapas.
            </p>
          </div>
          <Link to={`/candidato/instrutores/${id}`} className="btn btn-outline btn-sm">
            ‹ Voltar ao perfil
          </Link>
        </div>

        <Stepper steps={STEPS} currentStep={step} />

        <ErrorBanner message={error} />

        {loadError ? (
          <ErrorState error={loadError} onRetry={loadInstructor} retrying={loading} />
        ) : loading ? (
          <BookingListSkeleton count={2} statusText="Carregando agenda do instrutor..." />
        ) : instructor ? (
          <form onSubmit={handleSubmit} className="grid g-asym">
            <Card className="stack">
              {step === 0 && (
                <div key="bk-step-0" className="stack ac-step-enter">
                  <h2>1. Escolha o serviço e o veículo</h2>
                  <div className="grid g2">
                    <FormField id="bk-service" label="Tipo de serviço">
                      <Select
                        id="bk-service"
                        value={tipoServico}
                        onChange={(e) => setTipoServico(e.target.value)}
                      >
                        {Object.entries(LABELS_SERVICO).map(([key, label]) => (
                          <option key={key} value={key}>
                            {label}
                          </option>
                        ))}
                      </Select>
                    </FormField>

                    <FormField id="bk-dur" label="Duração da aula">
                      <Select
                        id="bk-dur"
                        value={duracao}
                        onChange={(e) => setDuracao(Number(e.target.value))}
                      >
                        <option value={60}>60 minutos (1h)</option>
                        <option value={90}>90 minutos (1h30)</option>
                        <option value={120}>120 minutos (2h)</option>
                      </Select>
                    </FormField>
                  </div>

                  {instructor.veiculos.length > 0 && (
                    <FormField id="bk-veh" label="Veículo">
                      <Select
                        id="bk-veh"
                        value={veiculoId}
                        onChange={(e) => setVeiculoId(e.target.value)}
                      >
                        {instructor.veiculos.map((v) => (
                          <option key={v.id} value={String(v.id)}>
                            {v.modelo} ({v.ano} · {v.cambio})
                          </option>
                        ))}
                        {Boolean(instructor.atende_sem_veiculo) && (
                          <option value="">Utilizar veículo próprio do candidato</option>
                        )}
                      </Select>
                    </FormField>
                  )}

                  <div className="row" style={{ justifyContent: 'flex-end' }}>
                    <Button type="button" onClick={() => setStep(1)}>
                      Próximo: Data e horário
                    </Button>
                  </div>
                </div>
              )}

              {step === 1 && (
                <div key="bk-step-1" className="stack ac-step-enter">
                  <h2>2. Escolha a data e o horário</h2>
                  <div className="stack-sm">
                    <span className="form-label">Próximos dias</span>
                    <div className="slots-grid">
                      {upcomingDays.map((day) => (
                        <button
                          key={day.iso}
                          type="button"
                          className={`slot-btn ${selectedDate === day.iso ? 'selected' : ''}`}
                          onClick={() => setSelectedDate(day.iso)}
                        >
                          {day.dayShort}
                          <br />
                          {day.dayNum}
                        </button>
                      ))}
                    </div>
                    <div style={{ maxWidth: 220, marginTop: 6 }}>
                      <FormField id="bk-custom-date" label="Ou selecione outra data">
                        <Input
                          id="bk-custom-date"
                          type="date"
                          value={selectedDate}
                          onChange={(e) => setSelectedDate(e.target.value)}
                        />
                      </FormField>
                    </div>
                  </div>

                  <div className="stack-sm">
                    <span className="form-label">Horários disponíveis em {selectedDate}</span>
                    {loadingSlots ? (
                      <small>Consultando horários livres no servidor...</small>
                    ) : slots.length === 0 ? (
                      <p className="muted">
                        O instrutor não possui janela de atendimento cadastrada para este dia da
                        semana.
                      </p>
                    ) : (
                      <div className="slots-grid">
                        {slots.map((slot) => (
                          <button
                            key={slot.hora_inicio}
                            type="button"
                            disabled={!slot.disponivel}
                            className={`slot-btn ${selectedSlot === slot.hora_inicio ? 'selected' : ''}`}
                            onClick={() => setSelectedSlot(slot.hora_inicio)}
                          >
                            {slot.hora_inicio}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="row between">
                    <Button type="button" variant="outline" onClick={() => setStep(0)}>
                      Voltar
                    </Button>
                    <Button
                      type="button"
                      disabled={!selectedSlot}
                      onClick={() => {
                        setError(null);
                        setStep(2);
                      }}
                    >
                      Próximo: Ponto e revisão
                    </Button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div key="bk-step-2" className="stack ac-step-enter">
                  <h2>3. Ponto de encontro e envio</h2>
                  <FormField
                    id="bk-ponto"
                    label="Ponto de encontro"
                    required
                    hint="Informe endereço, praça ou referência de fácil identificação."
                  >
                    <Input
                      id="bk-ponto"
                      type="text"
                      required
                      minLength={5}
                      value={pontoEncontro}
                      onChange={(e) => setPontoEncontro(e.target.value)}
                      placeholder="Informe endereço ou ponto de referência"
                    />
                  </FormField>

                  <div className="row between">
                    <Button type="button" variant="outline" onClick={() => setStep(1)}>
                      Voltar
                    </Button>
                    <Button
                      type="submit"
                      loading={submitting}
                      disabled={!selectedSlot || !instructor.apto_receber_solicitacoes}
                    >
                      {submitting ? 'Enviando solicitação...' : 'Confirmar solicitação'}
                    </Button>
                  </div>
                </div>
              )}
            </Card>

            <Card elevated className="stack" style={{ alignSelf: 'start' }}>
              <h2>Resumo da solicitação</h2>
              <div className="line" />
              <div className="row between">
                <span className="muted">Instrutor</span>
                <strong>{instructor.nome}</strong>
              </div>
              <div className="row between">
                <span className="muted">Serviço</span>
                <strong>{LABELS_SERVICO[tipoServico]}</strong>
              </div>
              <div className="row between">
                <span className="muted">Data / horário</span>
                <strong>
                  {selectedSlot ? `${selectedDate} às ${selectedSlot}` : 'Selecione na etapa 2'}
                </strong>
              </div>
              <div className="row between">
                <span className="muted">Duração</span>
                <strong>{duracao} minutos</strong>
              </div>
              <div className="line" />
              <div className="row between">
                <span>Valor calculado</span>
                <strong className="number yellow" style={{ fontSize: 22 }}>
                  {formatCurrency(estimatedTotal)}
                </strong>
              </div>
              <div className="note">
                O valor final é validado pelo servidor. A aula inicia no estado{' '}
                <strong>SOLICITADO</strong> e aguarda confirmação do instrutor (RN02 / RN03).
              </div>
            </Card>
          </form>
        ) : null}
      </div>
    </AppShell>
  );
}
