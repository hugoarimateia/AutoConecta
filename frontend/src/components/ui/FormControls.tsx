import React, { useId, useState } from 'react';
import { EyeIcon, EyeOffIcon } from '../Icons';

export interface FormFieldProps {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string | null;
  children: React.ReactNode;
}

export function FormField({ id, label, required, hint, error, children }: FormFieldProps) {
  return (
    <div className="form-group">
      <label className="form-label" htmlFor={id}>
        {label} {required && <span aria-hidden="true">*</span>}
      </label>
      {children}
      {hint && !error && (
        <span className="form-hint" id={`${id}-hint`}>
          {hint}
        </span>
      )}
      {error && (
        <span className="form-error" role="alert" id={`${id}-err`}>
          {error}
        </span>
      )}
    </div>
  );
}

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  function Input(props, ref) {
    return <input ref={ref} {...props} />;
  }
);

export const Select = React.forwardRef<HTMLSelectElement, React.SelectHTMLAttributes<HTMLSelectElement>>(
  function Select({ children, ...props }, ref) {
    return (
      <select ref={ref} {...props}>
        {children}
      </select>
    );
  }
);

export interface PasswordInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  id: string;
}

export function PasswordInput({ id, ...props }: PasswordInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="password-wrap">
      <input id={id} type={visible ? 'text' : 'password'} {...props} />
      <button
        type="button"
        className="password-toggle"
        aria-pressed={visible}
        aria-label={visible ? 'Ocultar senha' : 'Mostrar senha'}
        onClick={() => setVisible((prev) => !prev)}
      >
        {visible ? <EyeOffIcon /> : <EyeIcon />}
        <span className="visually-hidden">{visible ? 'Ocultar' : 'Ver'}</span>
      </button>
    </div>
  );
}

export function Checkbox({
  id,
  label,
  checked,
  onChange,
  disabled,
}: {
  id?: string;
  label: React.ReactNode;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
}) {
  const autoId = useId();
  const inputId = id || autoId;
  return (
    <label
      htmlFor={inputId}
      className="row"
      style={{ gap: 10, flexWrap: 'nowrap', cursor: disabled ? 'not-allowed' : 'pointer', minHeight: 40 }}
    >
      <input
        id={inputId}
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange(e.target.checked)}
        style={{ width: 18, height: 18, flexShrink: 0 }}
      />
      <span style={{ fontSize: 13.5 }}>{label}</span>
    </label>
  );
}

export function RadioGroup({
  name,
  value,
  options,
  onChange,
}: {
  name: string;
  value: string;
  options: Array<{ value: string; label: string; description?: string }>;
  onChange: (val: string) => void;
}) {
  return (
    <div className="grid g2">
      {options.map((opt) => {
        const active = value === opt.value;
        return (
          <label
            key={opt.value}
            className={`ac-card stack-sm ${active ? 'elevated' : ''}`}
            style={{
              cursor: 'pointer',
              borderColor: active ? 'var(--accent)' : undefined,
              background: active ? 'var(--accent-soft-bg)' : undefined,
            }}
          >
            <div className="row" style={{ gap: 8, flexWrap: 'nowrap' }}>
              <input
                type="radio"
                name={name}
                value={opt.value}
                checked={active}
                onChange={() => onChange(opt.value)}
                style={{ width: 18, height: 18, flexShrink: 0 }}
              />
              <strong style={{ fontSize: 14 }}>{opt.label}</strong>
            </div>
            {opt.description && <small>{opt.description}</small>}
          </label>
        );
      })}
    </div>
  );
}

export function Switch({
  checked,
  onChange,
  label,
  disabled,
}: {
  checked: boolean;
  onChange: () => void;
  label: React.ReactNode;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={onChange}
      className="ac-switch"
      style={{
        background: 'transparent',
        border: 0,
        padding: 0,
        color: 'var(--text-primary)',
        fontFamily: 'var(--font-sans)',
        fontSize: 14,
        fontWeight: 600,
      }}
    >
      <span className={`ac-switch-track ${checked ? 'checked' : ''}`} aria-hidden="true">
        <span className="ac-switch-thumb" />
      </span>
      <span>{label}</span>
    </button>
  );
}
