export function formatCurrency(value: number | string | null | undefined): string {
  const num = Number(value || 0);
  return num.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

export function formatDateTime(value: string | null | undefined): string {
  if (!value) return '—';
  const normalized = value.replace(' ', 'T');
  const d = new Date(normalized);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatDateOnly(value: string | null | undefined): string {
  if (!value) return '—';
  const parts = value.slice(0, 10).split('-');
  if (parts.length !== 3) return value;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

export function getInitials(name: string | null | undefined): string {
  if (!name) return 'AC';
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export const DIAS_SEMANA = [
  'Domingo',
  'Segunda-feira',
  'Terça-feira',
  'Quarta-feira',
  'Quinta-feira',
  'Sexta-feira',
  'Sábado',
];

export const DIAS_CURTOS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

export const LABELS_SERVICO: Record<string, string> = {
  AULA_AVULSA: 'Aula prática avulsa',
  REFORCO_EXAME: 'Reforço para exame prático',
  DIRECAO_URBANA: 'Direção urbana',
  BALIZA_MANOBRAS: 'Baliza e manobras',
  RODOVIA: 'Rodovia e via expressa',
};

export const LABELS_OBJETIVO: Record<string, string> = {
  PRIMEIRA_HABILITACAO: 'Primeira habilitação',
  REFORCO_EXAME_PRATICO: 'Reforço para exame prático',
  APRIMORAMENTO_RETOMADA: 'Aprimoramento ou retomada da direção',
};

export const LABELS_MEIO_PAGAMENTO: Record<string, string> = {
  PIX_DEMO: 'Pix demonstrativo',
  CARTAO_DEMO: 'Cartão demonstrativo',
  BOLETO_DEMO: 'Boleto demonstrativo',
};

export const LABELS_TIPO_DOC: Record<string, string> = {
  CREDENCIAL_INSTRUTOR: 'Credencial de Instrutor',
  CNH_PROFISSIONAL: 'CNH Profissional',
  DOCUMENTO_VEICULO: 'Documento do Veículo (CRLV)',
  COMPROVANTE_RESIDENCIA: 'Comprovante de Residência',
  OUTRO: 'Outro Documento',
};

export function toSqlDateString(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}
