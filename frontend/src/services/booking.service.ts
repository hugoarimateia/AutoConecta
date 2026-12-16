import { apiRequest } from './api';
import { Booking, ComplaintItem, LessonLog, MessageItem, PaymentItem, Review } from '../types';

export const bookingService = {
  async list(status?: string) {
    const qs = status ? `?status=${encodeURIComponent(status)}` : '';
    return apiRequest<{ agendamentos: Booking[] }>(`/agendamentos${qs}`);
  },
  async getById(id: number) {
    return apiRequest<{ agendamento: Booking }>(`/agendamentos/${id}`);
  },
  async create(payload: {
    instrutor_id: number;
    veiculo_id?: number | null;
    data_hora: string;
    duracao_minutos: number;
    tipo_servico: string;
    ponto_encontro: string;
  }) {
    return apiRequest<{ agendamento: Booking }>('/agendamentos', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },
  async updateStatus(id: number, acao: 'CONFIRMAR' | 'RECUSAR' | 'CANCELAR', motivo?: string) {
    return apiRequest<{ agendamento: Booking }>(`/agendamentos/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ acao, motivo }),
    });
  },
  async proposeReschedule(id: number, nova_data_hora: string, motivo: string) {
    return apiRequest<{ agendamento: Booking }>(`/agendamentos/${id}/reagendar`, {
      method: 'POST',
      body: JSON.stringify({ nova_data_hora, motivo }),
    });
  },
  async respondReschedule(id: number, decisao: 'ACEITAR' | 'RECUSAR', motivo?: string) {
    return apiRequest<{ agendamento: Booking }>(`/agendamentos/${id}/responder-reagendamento`, {
      method: 'POST',
      body: JSON.stringify({ decisao, motivo }),
    });
  },
  async startLesson(id: number, hora_inicio_real?: string) {
    return apiRequest<{ registro: LessonLog }>(`/agendamentos/${id}/iniciar`, {
      method: 'POST',
      body: JSON.stringify({ hora_inicio_real }),
    });
  },
  async completeLesson(
    id: number,
    payload: {
      hora_inicio_real?: string;
      hora_fim_real: string;
      exercicios: string;
      pontos_melhoria: string;
      observacoes?: string;
    }
  ) {
    return apiRequest<{ registro: LessonLog }>(`/agendamentos/${id}/concluir`, {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },
  async listLessonLogs() {
    return apiRequest<{ registros: LessonLog[] }>('/registros-aula');
  },
  async createPayment(agendamentoId: number, meio_pagamento: 'PIX_DEMO' | 'CARTAO_DEMO' | 'BOLETO_DEMO') {
    return apiRequest<{ pagamento: PaymentItem }>(`/agendamentos/${agendamentoId}/pagamento`, {
      method: 'POST',
      body: JSON.stringify({ meio_pagamento }),
    });
  },
  async listPayments(status?: string) {
    const qs = status ? `?status=${encodeURIComponent(status)}` : '';
    return apiRequest<{
      items: PaymentItem[];
      resumo: {
        receita_bruta: number;
        total_taxas: number;
        valor_liquido: number;
        total_pendente: number;
        qtd_confirmados: number;
        qtd_pendentes: number;
        qtd_recusados: number;
      } | null;
      demo_mode: boolean;
      percentual_taxa: number;
    }>(`/pagamentos${qs}`);
  },
  async simulatePayment(
    paymentId: number,
    evento: 'CONFIRMAR' | 'RECUSAR' | 'CANCELAR' | 'ESTORNAR',
    evento_idempotencia?: string
  ) {
    return apiRequest<{ idempotentReplay: boolean; payment: PaymentItem }>(
      `/pagamentos/${paymentId}/simular`,
      {
        method: 'POST',
        body: JSON.stringify({ evento, evento_idempotencia }),
      }
    );
  },
  async createReview(agendamentoId: number, nota: number, comentario: string) {
    return apiRequest<{ avaliacao: Review }>(`/agendamentos/${agendamentoId}/avaliacao`, {
      method: 'POST',
      body: JSON.stringify({ nota, comentario }),
    });
  },
  async listMyReviews() {
    return apiRequest<{ avaliacoes: Review[] }>('/avaliacoes/minhas');
  },
  async listMessages(agendamentoId: number) {
    return apiRequest<{
      agendamento: { id: number; status: string; data_hora: string; candidato_nome: string; instrutor_nome: string };
      mensagens: MessageItem[];
    }>(`/agendamentos/${agendamentoId}/mensagens`);
  },
  async sendMessage(agendamentoId: number, conteudo: string) {
    return apiRequest<{ mensagem: MessageItem }>(`/agendamentos/${agendamentoId}/mensagens`, {
      method: 'POST',
      body: JSON.stringify({ conteudo }),
    });
  },
  async listComplaints() {
    return apiRequest<{ denuncias: ComplaintItem[] }>('/denuncias');
  },
  async createComplaint(payload: { agendamento_id?: number | null; motivo: string; descricao: string }) {
    return apiRequest<{ denuncia: ComplaintItem }>('/denuncias', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },
};
