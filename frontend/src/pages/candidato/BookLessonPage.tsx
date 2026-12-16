import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AppShell } from '../../components/AppShell';
import { instructorService } from '../../services/instructor.service';
import { bookingService } from '../../services/booking.service';
import { InstructorDetail } from '../../types';
import { ApiError } from '../../services/api';
import { DIAS_CURTOS, formatCurrency, LABELS_SERVICO, toSqlDateString } from '../../utils/format';
import { ErrorBanner, LoadingState } from '../../components/Feedback';

export function BookLessonPage() {
  const { id } = useParams();
  const navigate = useNavigate();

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
  const [error, setError] = useState<string | null>(null);

  const upcomingDays = useMemo(() => {
    const list: Array<{ iso: string; dayShort: string; dayNum: string }> = [];
    for (let i = 1; i <= 10; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      list.push({
        iso: toSqlDateString(d),
        dayShort: DIAS_CURTOS[d.getDay()],
        dayNum: String(d.getDate()).padStart(2, '0'),
      });
    }
    return list;
  }, []);

  useEffect(() => {
    async function loadInstructor() {
      setLoading(true);
      try {
        const res = await instructorService.getPublicProfile(Number(id));
        setInstructor(res.instrutor);
        if (res.instrutor.veiculos.length > 0) {
          setVeiculoId(String(res.instrutor.veiculos[0].id));
        }
        setPontoEncontro(`Centro, ${res.instrutor.municipio} – ${res.instrutor.uf}`);
      } catch {
        setError('Instrutor não encontrado.');
      } finally {
        setLoading(false);
      }
    }
    loadInstructor();
  }, [id]);

  useEffect(() => {
    async function loadSlots() {
      if (!id || !selectedDate) return;
      setLoadingSlots(true);
      setSelectedSlot('');
      try {
        const res = await instructorService.getSlots(Number(id), selectedDate, duracao);
        setSlots(res.slots);
      } catch {
        setSlots([]);
      } finally {
        setLoadingSlots(false);
      }
    }
    loadSlots();
  }, [id, selectedDate, duracao]);

  const estimatedTotal = instructor ? (instructor.preco_hora * duracao) / 60 : 0;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!instructor || !selectedSlot) {
      setError('Escolha um horário disponível antes de confirmar a solicitação.');
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      await bookingService.create({
        instrutor_id: instructor.id,
        veiculo_id: veiculoId ? Number(veiculoId) : null,
        data_hora: `${selectedDate} ${selectedSlot}:00`,
        duracao_minutos: duracao,
        tipo_servico: tipoServico,
        ponto_encontro: pontoEncontro,
      });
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
            <small>1. Serviço / 2. Data e horário / 3. Revisão e confirmação</small>
          </div>
          <Link to={`/candidato/instrutores/${id}`} className="btn btn-outline btn-sm">
            ‹ Voltar ao perfil
          </Link>
        </div>

        <ErrorBanner message={error} />

        {loading ? (
          <LoadingState message="Carregando agenda do instrutor..." />
        ) : instructor ? (
          <form onSubmit={handleSubmit} className="grid g-asym">
            <div className="panel stack">
              <div className="grid g2">
                <div className="form-group">
                  <label className="form-label" htmlFor="bk-service">
                    Tipo de serviço
                  </label>
                  <select
                    id="bk-service"
                    value={tipoServico}
                    onChange={(e) => setTipoServico(e.target.value)}
                  >
                    {Object.entries(LABELS_SERVICO).map(([key, label]) => (
                      <option key={key} value={key}>
                        {label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="bk-dur">
                    Duração da aula
                  </label>
                  <select
                    id="bk-dur"
                    value={duracao}
                    onChange={(e) => setDuracao(Number(e.target.value))}
                  >
                    <option value={60}>60 minutos (1h)</option>
                    <option value={90}>90 minutos (1h30)</option>
                    <option value={120}>120 minutos (2h)</option>
                  </select>
                </div>
              </div>

              {instructor.veiculos.length > 0 && (
                <div className="form-group">
                  <label className="form-label" htmlFor="bk-veh">
                    Veículo
                  </label>
                  <select
                    id="bk-veh"
                    value={veiculoId}
                    onChange={(e) => setVeiculoId(e.target.value)}
                  >
                    {instructor.veiculos.map((v) => (
                      <option key={v.id} value={String(v.id)}>
                        {v.modelo} ({v.ano} • {v.cambio})
                      </option>
                    ))}
                    {Boolean(instructor.atende_sem_veiculo) && (
                      <option value="">Utilizar veículo próprio do candidato</option>
                    )}
                  </select>
                </div>
              )}

              <div className="stack-sm">
                <span className="form-label">Escolha uma data</span>
                <div className="slots-grid">
                  {upcomingDays.map((day) => (
                    <button
                      key={day.iso}
                      type="button"
                      className={`slot-btn${selectedDate === day.iso ? ' selected' : ''}`}
                      onClick={() => setSelectedDate(day.iso)}
                    >
                      {day.dayShort}
                      <br />
                      {day.dayNum}
                    </button>
                  ))}
                </div>
                <div className="form-group" style={{ maxWidth: 220, marginTop: 6 }}>
                  <label className="form-label" htmlFor="bk-custom-date">
                    Ou selecione outra data
                  </label>
                  <input
                    id="bk-custom-date"
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                  />
                </div>
              </div>

              <div className="stack-sm">
                <span className="form-label">Horários disponíveis em {selectedDate}</span>
                {loadingSlots ? (
                  <small>Consultando horários livres no servidor...</small>
                ) : slots.length === 0 ? (
                  <p className="muted">
                    O instrutor não possui janela de atendimento cadastrada para este dia da semana.
                  </p>
                ) : (
                  <div className="slots-grid">
                    {slots.map((slot) => (
                      <button
                        key={slot.hora_inicio}
                        type="button"
                        disabled={!slot.disponivel}
                        className={`slot-btn${selectedSlot === slot.hora_inicio ? ' selected' : ''}`}
                        onClick={() => setSelectedSlot(slot.hora_inicio)}
                      >
                        {slot.hora_inicio}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="bk-ponto">
                  Ponto de encontro *
                </label>
                <input
                  id="bk-ponto"
                  type="text"
                  required
                  minLength={5}
                  value={pontoEncontro}
                  onChange={(e) => setPontoEncontro(e.target.value)}
                  placeholder="Informe endereço ou ponto de referência"
                />
              </div>
            </div>

            <aside className="panel stack" style={{ alignSelf: 'start' }}>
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
                <strong>{selectedSlot ? `${selectedDate} às ${selectedSlot}` : 'Selecione um horário'}</strong>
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
              <button
                type="submit"
                className="btn btn-block"
                disabled={submitting || !selectedSlot || !instructor.apto_receber_solicitacoes}
              >
                {submitting ? 'Enviando solicitação...' : 'Confirmar solicitação'}
              </button>
            </aside>
          </form>
        ) : null}
      </div>
    </AppShell>
  );
}
