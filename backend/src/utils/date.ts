const FORTALEZA_TZ = 'America/Fortaleza';

const fortalezaPartsFormatter = new Intl.DateTimeFormat('en-US', {
  timeZone: FORTALEZA_TZ,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  weekday: 'short',
  hour12: false,
});

const WEEKDAY_MAP: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

function getFortalezaParts(date: Date) {
  const parts = fortalezaPartsFormatter.formatToParts(date);
  const map: Record<string, string> = {};
  for (const part of parts) {
    if (part.type !== 'literal') {
      map[part.type] = part.value;
    }
  }
  return {
    year: map.year,
    month: map.month,
    day: map.day,
    hour: map.hour === '24' ? '00' : map.hour,
    minute: map.minute,
    second: map.second,
    dayOfWeek: WEEKDAY_MAP[map.weekday] ?? 0,
  };
}

export function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

export function parseLocalDateTime(input: string): Date {
  // Aceita "YYYY-MM-DD HH:mm:ss", "YYYY-MM-DDTHH:mm" (assumindo -03:00 America/Fortaleza) ou ISO com offset/Z
  const trimmed = input.trim();
  const normalized = trimmed.replace('T', ' ');
  const naiveMatch = normalized.match(/^(\d{4})-(\d{2})-(\d{2})\s+(\d{2}):(\d{2})(?::(\d{2}))?$/);
  if (naiveMatch) {
    const [, y, m, d, hh, mm, ss] = naiveMatch;
    const iso = `${y}-${m}-${d}T${hh}:${mm}:${ss || '00'}-03:00`;
    const parsed = new Date(iso);
    if (Number.isNaN(parsed.getTime())) {
      throw new Error('Data/hora inválida');
    }
    return parsed;
  }

  const parsed = new Date(trimmed);
  if (Number.isNaN(parsed.getTime())) {
    throw new Error('Data/hora inválida');
  }
  return parsed;
}

export function formatSqlDateTime(date: Date): string {
  return date.toISOString();
}

export function formatSqlDate(date: Date): string {
  const p = getFortalezaParts(date);
  return `${p.year}-${p.month}-${p.day}`;
}

export function formatTimeHHMMSS(date: Date): string {
  const p = getFortalezaParts(date);
  return `${p.hour}:${p.minute}:${p.second}`;
}

export function getLocalDayOfWeek(date: Date): number {
  return getFortalezaParts(date).dayOfWeek;
}

export function addMinutes(date: Date, minutes: number): Date {
  return new Date(date.getTime() + minutes * 60 * 1000);
}

export function timeToMinutes(timeStr: string): number {
  const parts = timeStr.split(':').map(Number);
  return parts[0] * 60 + (parts[1] || 0);
}

export function isDateNotExpired(dateStr: string | null): boolean {
  if (!dateStr) return false;
  const today = formatSqlDate(new Date());
  return dateStr.slice(0, 10) >= today;
}
