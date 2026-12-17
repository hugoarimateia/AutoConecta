import React from 'react';
import { ThemePreference, useTheme } from '../../contexts/ThemeContext';
import { MonitorIcon, MoonIcon, SunIcon } from '../Icons';

export function ThemeSwitcher({ mode = 'compact' }: { mode?: 'compact' | 'full' }) {
  const { preference, resolvedTheme, setPreference, toggleTheme } = useTheme();

  if (mode === 'compact') {
    const isDark = resolvedTheme === 'dark';
    return (
      <button
        type="button"
        className="btn btn-outline btn-sm"
        onClick={toggleTheme}
        aria-label={isDark ? 'Alternar para tema claro' : 'Alternar para tema escuro'}
        title={isDark ? 'Tema escuro ativo (clique para alternar)' : 'Tema claro ativo (clique para alternar)'}
        style={{ gap: 6 }}
      >
        {isDark ? <SunIcon /> : <MoonIcon />}
        <span>{isDark ? 'Claro' : 'Escuro'}</span>
      </button>
    );
  }

  const options: Array<{ value: ThemePreference; label: string; icon: React.ReactNode }> = [
    { value: 'system', label: 'Sistema', icon: <MonitorIcon /> },
    { value: 'light', label: 'Claro', icon: <SunIcon /> },
    { value: 'dark', label: 'Escuro', icon: <MoonIcon /> },
  ];

  return (
    <div className="ac-theme-group" role="group" aria-label="Preferência de tema">
      {options.map((opt) => {
        const active = preference === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            className={`ac-theme-btn ${active ? 'active' : ''}`}
            aria-pressed={active}
            onClick={() => setPreference(opt.value)}
          >
            {opt.icon}
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
