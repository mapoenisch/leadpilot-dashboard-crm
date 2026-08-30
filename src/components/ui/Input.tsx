import React from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string | boolean;
  helperText?: string;
  sizeVariant?: 'sm' | 'md';
}

export function Input({
  label,
  placeholder,
  type = 'text',
  value,
  onChange,
  disabled = false,
  error,
  helperText,
  sizeVariant = 'md',
  style,
  ...rest
}: InputProps) {
  const [focused, setFocused] = React.useState(false);
  const pad = sizeVariant === 'sm' ? '9px 14px' : '13px 16px';
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontFamily: 'var(--font-body)', width: '100%' }}>
      {label && (
        <label style={{ fontSize: '13px', color: 'var(--color-text-muted)', fontWeight: 500 }}>
          {label}
        </label>
      )}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        disabled={disabled}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          background: 'var(--color-surface)',
          border: `1.5px solid ${error ? 'var(--color-error)' : focused ? 'var(--color-primary)' : 'var(--color-border)'}`,
          borderRadius: 'var(--radius-md)',
          color: 'var(--color-text)',
          padding: pad,
          fontSize: '14px',
          fontFamily: 'inherit',
          outline: 'none',
          boxShadow: focused && !error ? 'var(--focus-ring)' : 'none',
          opacity: disabled ? 0.5 : 1,
          transition: 'border-color 150ms ease-in-out',
          ...style,
        }}
        {...rest}
      />
      {(helperText || error) && (
        <span style={{ fontSize: '12px', color: error ? 'var(--color-error)' : 'var(--color-text-muted)' }}>
          {typeof error === 'string' ? error : helperText}
        </span>
      )}
    </div>
  );
}
