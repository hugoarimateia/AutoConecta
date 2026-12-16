export const PERFIS = ['CANDIDATO', 'INSTRUTOR', 'ADMIN'] as const;
export type PerfilUsuario = (typeof PERFIS)[number];

export const OBJETIVOS_CANDIDATO = [
  'PRIMEIRA_HABILITACAO',
  'REFORCO_EXAME_PRATICO',
  'APRIMORAMENTO_RETOMADA',
] as const;
export type ObjetivoCandidato = (typeof OBJETIVOS_CANDIDATO)[number];

export const CATEGORIAS_CNH = ['A', 'B', 'AB', 'C', 'D', 'E'] as const;
export type CategoriaCNH = (typeof CATEGORIAS_CNH)[number];

export const STATUS_VALIDACAO = [
  'PENDENTE',
  'APROVADO',
  'CORRECAO_SOLICITADA',
  'RECUSADO',
] as const;
export type StatusValidacao = (typeof STATUS_VALIDACAO)[number];

export const TIPOS_DOCUMENTO = [
  'CREDENCIAL_INSTRUTOR',
  'CNH_PROFISSIONAL',
  'DOCUMENTO_VEICULO',
  'COMPROVANTE_RESIDENCIA',
  'OUTRO',
] as const;
export type TipoDocumento = (typeof TIPOS_DOCUMENTO)[number];

export const TIPOS_CAMBIO = ['MANUAL', 'AUTOMATICO'] as const;
export type TipoCambio = (typeof TIPOS_CAMBIO)[number];

export const TIPOS_SERVICO = [
  'AULA_AVULSA',
  'REFORCO_EXAME',
  'DIRECAO_URBANA',
  'BALIZA_MANOBRAS',
  'RODOVIA',
] as const;
export type TipoServico = (typeof TIPOS_SERVICO)[number];

export const STATUS_AGENDAMENTO = [
  'SOLICITADO',
  'CONFIRMADO',
  'REAGENDAMENTO_PROPOSTO',
  'RECUSADO',
  'CONCLUIDO',
  'CANCELADO',
] as const;
export type StatusAgendamento = (typeof STATUS_AGENDAMENTO)[number];

export const MEIOS_PAGAMENTO = ['PIX_DEMO', 'CARTAO_DEMO', 'BOLETO_DEMO'] as const;
export type MeioPagamento = (typeof MEIOS_PAGAMENTO)[number];

export const STATUS_PAGAMENTO = [
  'AGUARDANDO_CONFIRMACAO',
  'CONFIRMADO',
  'RECUSADO',
  'CANCELADO',
  'ESTORNADO',
] as const;
export type StatusPagamento = (typeof STATUS_PAGAMENTO)[number];

export const STATUS_DENUNCIA = [
  'ABERTA',
  'EM_ANALISE',
  'RESOLVIDA',
  'ARQUIVADA',
] as const;
export type StatusDenuncia = (typeof STATUS_DENUNCIA)[number];

export const DURACOES_PERMITIDAS = [60, 90, 120] as const;

export const UPLOAD_LIMITS = {
  MAX_SIZE_BYTES: 5 * 1024 * 1024, // 5 MB
  ALLOWED_MIMES: ['application/pdf', 'image/png', 'image/jpeg', 'text/plain'],
} as const;

export const CHAT_AUTHORIZED_STATUSES: StatusAgendamento[] = ['CONFIRMADO', 'CONCLUIDO'];
export const CHAT_SEND_ALLOWED_STATUSES: StatusAgendamento[] = ['CONFIRMADO', 'CONCLUIDO'];
