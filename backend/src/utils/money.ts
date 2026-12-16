/**
 * Utilitários financeiros em centavos inteiros para evitar imprecisão de ponto flutuante.
 */
export function toCents(value: number | string): number {
  const num = typeof value === 'string' ? Number(value) : value;
  return Math.round(num * 100);
}

export function fromCents(cents: number): string {
  return (cents / 100).toFixed(2);
}

export function calculateLessonPrice(precoHora: number | string, duracaoMinutos: number): string {
  const centsPerHour = toCents(precoHora);
  const totalCents = Math.round((centsPerHour * duracaoMinutos) / 60);
  return fromCents(totalCents);
}

export function calculateFeeBreakdown(
  valorTotal: number | string,
  feePercent: number
): { valorTotal: string; taxaPlataforma: string; valorLiquido: string; percentualTaxa: string } {
  const totalCents = toCents(valorTotal);
  const feeCents = Math.round((totalCents * feePercent) / 100);
  const netCents = totalCents - feeCents;
  return {
    valorTotal: fromCents(totalCents),
    taxaPlataforma: fromCents(feeCents),
    valorLiquido: fromCents(netCents),
    percentualTaxa: feePercent.toFixed(2),
  };
}
