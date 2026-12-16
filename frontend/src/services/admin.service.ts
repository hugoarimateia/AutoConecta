import { apiRequest } from './api';
import { AuditLog, Booking, ComplaintItem, InstructorDocument, PaymentItem, UserProfile } from '../types';

export interface AdminInstructorItem {
  id: number;
  usuario_id: number;
  nome: string;
  email: string;
  telefone: string;
  municipio: string;
  uf: string;
  status_validacao: 'PENDENTE' | 'APROVADO' | 'CORRECAO_SOLICITADA' | 'RECUSADO';
  preco_hora: number;
  nota_media: number;
  total_avaliacoes: number;
  regiao_atuacao: string;
  autorizacao_numero: string | null;
  autorizacao_validade: string | null;
  justificativa_validacao: string | null;
  validado_em: string | null;
  criado_em: string;
  total_documentos: number;
  total_veiculos: number;
  documentos: InstructorDocument[];
}

export const adminService = {
  async dashboard() {
    return apiRequest<{
      indicadores: {
        instrutores_ativos: number;
        instrutores_pendentes: number;
        total_candidatos: number;
        aulas_confirmadas: number;
        aulas_concluidas: number;
        denuncias_abertas: number;
        volume_demo_confirmado: number;
      };
      fila_validacao: AdminInstructorItem[];
      denuncias_recentes: ComplaintItem[];
      auditoria_recente: AuditLog[];
    }>('/admin/dashboard');
  },
  async listInstructors(status?: string) {
    const qs = status ? `?status=${encodeURIComponent(status)}` : '';
    return apiRequest<{ instrutores: AdminInstructorItem[] }>(`/admin/instrutores${qs}`);
  },
  async decideInstructor(
    id: number,
    payload: { status_validacao: string; justificativa: string }
  ) {
    return apiRequest<{ instrutor: AdminInstructorItem }>(`/admin/instrutores/${id}/validacao`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    });
  },
  async listUsers(perfil?: string) {
    const qs = perfil ? `?perfil=${encodeURIComponent(perfil)}` : '';
    return apiRequest<{ usuarios: UserProfile[] }>(`/admin/usuarios${qs}`);
  },
  async listBookings(status?: string) {
    const qs = status ? `?status=${encodeURIComponent(status)}` : '';
    return apiRequest<{ agendamentos: Booking[] }>(`/admin/agendamentos${qs}`);
  },
  async listPayments(status?: string) {
    const qs = status ? `?status=${encodeURIComponent(status)}` : '';
    return apiRequest<{ pagamentos: PaymentItem[] }>(`/admin/pagamentos${qs}`);
  },
  async listComplaints(status?: string) {
    const qs = status ? `?status=${encodeURIComponent(status)}` : '';
    return apiRequest<{ denuncias: ComplaintItem[] }>(`/admin/denuncias${qs}`);
  },
  async decideComplaint(id: number, payload: { status: string; justificativa_admin: string }) {
    return apiRequest<{ denuncia: ComplaintItem }>(`/admin/denuncias/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    });
  },
  async listAudit(params?: { entidade?: string; acao?: string; limit?: number }) {
    const qs = new URLSearchParams();
    if (params?.entidade) qs.set('entidade', params.entidade);
    if (params?.acao) qs.set('acao', params.acao);
    if (params?.limit) qs.set('limit', String(params.limit));
    return apiRequest<{ auditoria: AuditLog[] }>(`/admin/auditoria?${qs.toString()}`);
  },
};
