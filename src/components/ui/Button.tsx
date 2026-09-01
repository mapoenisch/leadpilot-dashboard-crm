import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  fullWidth?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
}

const SIZES = {
  sm: { padding: '8px 16px', fontSize: '13px', gap: '6px' },
  md: { padding: '12px 22px', fontSize: '14px', gap: '8px' },
  lg: { padding: '16px 28px', fontSize: '15px', gap: '8px' },
};

function variantStyle(variant: string) {
  switch (variant) {
    case 'secondary':
      return {
        background: 'transparent',
        color: 'var(--color-primary)',
        border: '1.5px solid var(--color-primary)',
      };
    case 'accent':
      return {
        background: 'var(--color-accent)',
        color: 'var(--color-text-inverse)',
        border: '1.5px solid transparent',
      };
    case 'danger':
      return {
        background: 'var(--color-error)',
        color: 'var(--white)',
        border: '1.5px solid transparent',
      };
    default:
      return {
        background: 'var(--color-primary)',
        color: 'var(--color-text-inverse)',
        border: '1.5px solid transparent',
      };
  }
}

export function Button({
  variant = 'primary',
  size = 'md',
  disabled = false,
  fullWidth = false,
  iconLeft,
  iconRight,
  children,
  onClick,
  type = 'button',
  style,
  ...rest
}: ButtonProps) {
  const [hover, setHover] = React.useState(false);
  const base = variantStyle(variant);
  const sizeStyle = SIZES[size] || SIZES.md;
  const hoverBg = {
    primary: 'var(--color-primary-hover)',
    accent: 'var(--color-accent-hover)',
    secondary: 'var(--color-primary-soft)',
    danger: '#e0484d',
  }[variant];

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        whiteSpace: 'nowrap',
        flexShrink: 0,
        gap: sizeStyle.gap,
        width: fullWidth ? '100%' : 'auto',
        padding: sizeStyle.padding,
        fontSize: sizeStyle.fontSize,
        fontFamily: 'var(--font-body)',
        fontWeight: 600,
        borderRadius: 'var(--radius-full)',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.45 : 1,
        transition: 'all var(--duration-fast, 150ms) ease-in-out',
        ...base,
        background: !disabled && hover && hoverBg ? hoverBg : base.background,
        ...style,
      }}
      {...rest}
    >
      {iconLeft}
      {children}
      {iconRight}
    </button>
  );
}
