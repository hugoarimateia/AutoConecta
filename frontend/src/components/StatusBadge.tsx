import React from 'react';

type StatusTone = 'green' | 'yellow' | 'red' | 'gray' | 'info';

const STATUS_MAP: Record<string, { label: string; tone: StatusTone; symbol: string }> = {
  // Agendamento
  SOLICITADO: { label: 'Solicitado', tone: 'yellow', symbol: '◔' },
  CONFIRMADO: { label: 'Confirmado', tone: 'green', symbol: '✓' },
  REAGENDAMENTO_PROPOSTO: { label: 'Reagendamento proposto', tone: 'yellow', symbol: '◔' },
  CONCLUIDO: { label: 'Concluído', tone: 'green', symbol: '✓' },
  RECUSADO: { label: 'Recusado', tone: 'red', symbol: '!' },
  CANCELADO: { label: 'Cancelado', tone: 'red', symbol: '!' },

  // Validação profissional
  PENDENTE: { label: 'Pendente', tone: 'yellow', symbol: '◔' },
  APROVADO: { label: 'Aprovado', tone: 'green', symbol: '✓' },
  CORRECAO_SOLICITADA: { label: 'Correção solicitada', tone: 'yellow', symbol: '!' },

  // Pagamentos
  AGUARDANDO_CONFIRMACAO: { label: 'Aguardando confirmação', tone: 'yellow', symbol: '◔' },
  ESTORNADO: { label: 'Estornado', tone: 'gray', symbol: '•' },

  // Denúncias
  ABERTA: { label: 'Aberta', tone: 'red', symbol: '!' },
  EM_ANALISE: { label: 'Em análise', tone: 'info', symbol: '◔' },
  RESOLVIDA: { label: 'Resolvida', tone: 'green', symbol: '✓' },
  ARQUIVADA: { label: 'Arquivada', tone: 'gray', symbol: '•' },

  // Conta
  ATIVO: { label: 'Ativo', tone: 'green', symbol: '✓' },
  INATIVO: { label: 'Inativo', tone: 'gray', symbol: '•' },
  SUSPENSO: { label: 'Suspenso', tone: 'red', symbol: '!' },
};

export function StatusBadge({
  status,
  labelOverride,
}: {
  status?: string | null;
  labelOverride?: string;
}) {
  if (!status) return null;
  const entry = STATUS_MAP[status] ?? { label: status, tone: 'gray' as const, symbol: '•' };
  return (
    <span className={`chip ${entry.tone}`}>
      <span aria-hidden="true">{entry.symbol}</span>
      <span>{labelOverride || entry.label}</span>
    </span>
  );
}
