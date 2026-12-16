export type PerfilUsuario = 'CANDIDATO' | 'INSTRUTOR' | 'ADMIN';

export type ObjetivoCandidato =
  | 'PRIMEIRA_HABILITACAO'
  | 'REFORCO_EXAME_PRATICO'
  | 'APRIMORAMENTO_RETOMADA';

export type CategoriaCNH = 'A' | 'B' | 'AB' | 'C' | 'D' | 'E';

export type StatusValidacao = 'PENDENTE' | 'APROVADO' | 'CORRECAO_SOLICITADA' | 'RECUSADO';

export type StatusAgendamento =
  | 'SOLICITADO'
  | 'CONFIRMADO'
  | 'REAGENDAMENTO_PROPOSTO'
  | 'RECUSADO'
  | 'CONCLUIDO'
  | 'CANCELADO';

export type MeioPagamento = 'PIX_DEMO' | 'CARTAO_DEMO' | 'BOLETO_DEMO';

export type StatusPagamento =
  | 'AGUARDANDO_CONFIRMACAO'
  | 'CONFIRMADO'
  | 'RECUSADO'
  | 'CANCELADO'
  | 'ESTORNADO';

export type StatusDenuncia = 'ABERTA' | 'EM_ANALISE' | 'RESOLVIDA' | 'ARQUIVADA';

export interface UserProfile {
  id: number;
  nome: string;
  email: string;
  telefone: string;
  municipio: string;
  uf: string;
  perfil: PerfilUsuario;
  status_conta: 'ATIVO' | 'INATIVO' | 'SUSPENSO';
  criado_em?: string;
  candidato_id?: number | null;
  objetivo?: ObjetivoCandidato | null;
  categoria?: CategoriaCNH | null;
  instrutor_id?: number | null;
  status_validacao?: StatusValidacao | null;
  preco_hora?: number | string | null;
  nota_media?: number | string | null;
  total_avaliacoes?: number | null;
  regiao_atuacao?: string | null;
  bio?: string | null;
  autorizacao_numero?: string | null;
  autorizacao_validade?: string | null;
  justificativa_validacao?: string | null;
  aceita_solicitacoes?: number | boolean | null;
  atende_sem_veiculo?: number | boolean | null;
  latitude?: number | string | null;
  longitude?: number | string | null;
}

export interface InstructorCard {
  id: number;
  usuario_id: number;
  nome: string;
  municipio: string;
  uf: string;
  status_validacao: StatusValidacao;
  preco_hora: number;
  nota_media: number;
  total_avaliacoes: number;
  regiao_atuacao: string;
  bio: string | null;
  autorizacao_validade: string | null;
  atende_sem_veiculo: number;
  latitude: number | string | null;
  longitude: number | string | null;
  cambios: string[];
  veiculos_resumo: string | null;
  total_horarios: number;
  verificado: boolean;
  distancia_km: number | null;
}

export interface Vehicle {
  id: number;
  instrutor_id: number;
  modelo: string;
  ano: number;
  placa: string;
  cambio: 'MANUAL' | 'AUTOMATICO';
  documento_info: string | null;
  ativo: number;
}

export interface Availability {
  id: number;
  instrutor_id: number;
  dia_semana: number;
  hora_inicio: string;
  hora_fim: string;
  regiao_atendimento: string | null;
  ativo: number;
}

export interface Review {
  id: number;
  agendamento_id: number;
  nota: number;
  comentario: string | null;
  criado_em: string;
  candidato_nome?: string;
  instrutor_nome?: string;
  tipo_servico?: string;
  data_hora?: string;
}

export interface InstructorDetail extends InstructorCard {
  apto_receber_solicitacoes: boolean;
  veiculos: Vehicle[];
  disponibilidades: Availability[];
  avaliacoes: Review[];
}

export interface Booking {
  id: number;
  candidato_id: number;
  instrutor_id: number;
  veiculo_id: number | null;
  data_hora: string;
  data_hora_fim: string;
  duracao_minutos: number;
  tipo_servico: string;
  ponto_encontro: string;
  preco_contratado: string | number;
  status: StatusAgendamento;
  status_anterior: StatusAgendamento | null;
  data_hora_proposta: string | null;
  data_hora_fim_proposta: string | null;
  proposto_por: 'CANDIDATO' | 'INSTRUTOR' | null;
  motivo_alteracao: string | null;
  candidato_usuario_id: number;
  candidato_nome: string;
  candidato_telefone: string;
  candidato_municipio: string;
  candidato_uf: string;
  instrutor_usuario_id: number;
  instrutor_nome: string;
  instrutor_telefone: string;
  instrutor_municipio: string;
  instrutor_uf: string;
  veiculo_modelo: string | null;
  veiculo_placa: string | null;
  veiculo_cambio: string | null;
  pagamento_id: number | null;
  pagamento_status: StatusPagamento | null;
  meio_pagamento: MeioPagamento | null;
  pagamento_valor_total: string | number | null;
  taxa_plataforma: string | number | null;
  valor_liquido: string | number | null;
  transacao_externa_id: string | null;
  registro_aula_id: number | null;
  hora_inicio_real: string | null;
  hora_fim_real: string | null;
  exercicios: string | null;
  pontos_melhoria: string | null;
  avaliacao_id: number | null;
  avaliacao_nota: number | null;
  avaliacao_comentario: string | null;
  historico?: Array<{
    id: number;
    status_anterior: string | null;
    status_novo: string;
    data_hora_anterior: string | null;
    data_hora_nova: string | null;
    observacao: string | null;
    criado_em: string;
    usuario_nome: string;
  }>;
}

export interface PaymentItem {
  id: number;
  agendamento_id: number;
  valor_total: string | number;
  taxa_plataforma: string | number;
  valor_liquido: string | number;
  percentual_taxa: string | number;
  meio_pagamento: MeioPagamento;
  status: StatusPagamento;
  provedor: string;
  transacao_externa_id: string;
  demonstrativo: number;
  confirmado_em: string | null;
  criado_em: string;
  agendamento_data_hora: string;
  agendamento_status: StatusAgendamento;
  tipo_servico: string;
  duracao_minutos: number;
  candidato_nome: string;
  instrutor_nome: string;
}

export interface LessonLog {
  id: number;
  agendamento_id: number;
  hora_inicio_real: string;
  hora_fim_real: string | null;
  exercicios: string | null;
  pontos_melhoria: string | null;
  observacoes: string | null;
  concluido_em: string | null;
  data_hora: string;
  duracao_minutos: number;
  tipo_servico: string;
  ponto_encontro: string;
  agendamento_status: StatusAgendamento;
  candidato_nome: string;
  instrutor_nome: string;
  avaliacao_id: number | null;
  avaliacao_nota: number | null;
}

export interface MessageItem {
  id: number;
  agendamento_id: number;
  remetente_id: number;
  remetente_nome: string;
  remetente_perfil: PerfilUsuario;
  conteudo: string;
  data_envio: string;
}

export interface InstructorDocument {
  id: number;
  instrutor_id: number;
  tipo: string;
  status: StatusValidacao;
  nome_original: string;
  mime_type: string;
  tamanho_bytes: number;
  observacao_admin: string | null;
  criado_em: string;
}

export interface ComplaintItem {
  id: number;
  agendamento_id: number | null;
  autor_id: number;
  autor_nome: string;
  autor_perfil: PerfilUsuario;
  denunciado_id: number | null;
  denunciado_nome: string | null;
  motivo: string;
  descricao: string;
  status: StatusDenuncia;
  justificativa_admin: string | null;
  analisado_por_nome: string | null;
  analisado_em: string | null;
  criado_em: string;
}

export interface AuditLog {
  id: number;
  responsavel_id: number | null;
  responsavel_nome: string;
  responsavel_perfil: PerfilUsuario | null;
  entidade: string;
  entidade_id: string;
  acao: string;
  detalhes: string | null;
  ip_origem: string | null;
  data_hora: string;
}
