import React from 'react';

interface IconProps {
  className?: string;
}

export function HomeIcon({ className = 'ico' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 10l9-7 9 7v10h-6v-6H9v6H3z" />
    </svg>
  );
}

export function SearchIcon({ className = 'ico' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13z M16 16l5 5" />
    </svg>
  );
}

export function CalendarIcon({ className = 'ico' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 5h16v16H4z M8 3v4 M16 3v4 M4 10h16" />
    </svg>
  );
}

export function DocumentIcon({ className = 'ico' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 3h9l5 5v13H5z M14 3v5h5 M8 12h8 M8 16h8" />
    </svg>
  );
}

export function WalletIcon({ className = 'ico' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 6h18v14H3z M3 6l14-3v3 M15 11h6v5h-6z" />
    </svg>
  );
}

export function ChatIcon({ className = 'ico' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 4h18v13H9l-6 4z" />
    </svg>
  );
}

export function CarIcon({ className = 'ico' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 11l3-6h12l3 6v7H3z M5 18v3 M19 18v3 M3 11h18 M7 15h2 M15 15h2" />
    </svg>
  );
}

export function ShieldIcon({ className = 'ico' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3l8 3v6c0 5-8 9-8 9s-8-4-8-9V6z M8 12l3 3 5-6" />
    </svg>
  );
}

export function UsersIcon({ className = 'ico' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M2 21v-2a6 6 0 0 1 12 0v2 M16 4a4 4 0 0 1 0 8 M16 15a5 5 0 0 1 6 5" />
    </svg>
  );
}

export function AlertIcon({ className = 'ico' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3l10 18H2z M12 9v5 M12 17h.01" />
    </svg>
  );
}

export function SettingsIcon({ className = 'ico' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M12 2v3 M12 19v3 M2 12h3 M19 12h3 M5 5l2.5 2.5 M16.5 16.5L19 19 M19 5l-2.5 2.5 M7.5 16.5L5 19" />
    </svg>
  );
}

export function StarIcon({ className = 'ico', filled = false }: IconProps & { filled?: boolean }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      aria-hidden="true"
      style={filled ? { fill: 'currentColor' } : undefined}
    >
      <path d="M12 3l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" />
    </svg>
  );
}

export function LogoutIcon({ className = 'ico' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M10 4H4v16h6 M10 12h11 M17 8l4 4-4 4" />
    </svg>
  );
}

export function MapPinIcon({ className = 'ico' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11z M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />
    </svg>
  );
}
