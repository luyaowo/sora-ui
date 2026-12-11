import * as React from 'react';
import { LoadingIcon } from '@exora-ui/icons';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  pill?: boolean;
  block?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      pill = false,
      block = false,
      loading = false,
      icon,
      disabled,
      className = '',
      children,
      ...props
    },
    ref
  ) => {
    const classes = [
      'exo-btn',
      `exo-btn--${variant}`,
      `exo-btn--${size}`,
      pill ? 'exo-btn--pill' : '',
      block ? 'exo-btn--block' : '',
      className,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <button
        ref={ref}
        type={props.type ?? 'button'}
        disabled={disabled || loading}
        className={classes}
        {...props}
      >
        {loading ? <LoadingIcon size={size === 'sm' ? 16 : 18} className="exo-spin" /> : icon}
        {children}
      </button>
    );
  }
);
Button.displayName = 'Button';
