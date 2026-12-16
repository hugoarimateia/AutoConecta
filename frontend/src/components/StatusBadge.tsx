import React from 'react';

const STATUS_MAP: Record<string, { label: string; tone: '' | 'ok' | 'gray' | 'red' }> = {
  // Agendamento
  SOLICITADO: { label: 'Solicitado', tone: '' },
  CONFIRMADO: { label: 'Confirmado', tone: 'ok' },
  REAGENDAMENTO_PROPOSTO: { label: 'Reagendamento proposto', tone: '' },
  CONCLUIDO: { label: 'Concluído', tone: 'ok' },
  RECUSADO: { label: 'Recusado', tone: 'red' },
  CANCELADO: { label: 'Cancelado', tone: 'red' },

  // Validação profissional
  PENDENTE: { label: 'Pendente', tone: '' },
  APROVADO: { label: 'Aprovado', tone: 'ok' },
  CORRECAO_SOLICITADA: { label: 'Correção solicitada', tone: 'gray' },

  // Pagamentos
  AGUARDANDO_CONFIRMACAO: { label: 'Aguardando confirmação', tone: '' },
  ESTORNADO: { label: 'Estornado', tone: 'gray' },

  // Denúncias
  ABERTA: { label: 'Aberta', tone: '' },
  EM_ANALISE: { label: 'Em análise', tone: 'gray' },
  RESOLVIDA: { label: 'Resolvida', tone: 'ok' },
  ARQUIVADA: { label: 'Arquivada', tone: 'gray' },

  // Conta
  ATIVO: { label: 'Ativo', tone: 'ok' },
  INATIVO: { label: 'Inativo', tone: 'gray' },
  SUSPENSO: { label: 'Suspenso', tone: 'red' },
};

export function StatusBadge({ status, labelOverride }: { status: string; labelOverride?: string }) {
  const entry = STATUS_MAP[status] ?? { label: status, tone: 'gray' as const };
  return <span className={`chip ${entry.tone}`}>{labelOverride || entry.label}</span>;
}
