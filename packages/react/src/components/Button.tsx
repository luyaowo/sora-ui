import * as React from 'react';
import { LoadingIcon } from '@sora-ui/icons';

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
      'sora-btn',
      `sora-btn--${variant}`,
      `sora-btn--${size}`,
      pill ? 'sora-btn--pill' : '',
      block ? 'sora-btn--block' : '',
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
        {loading ? <LoadingIcon size={size === 'sm' ? 16 : 18} className="sora-spin" /> : icon}
        {children}
      </button>
    );
  }
);
Button.displayName = 'Button';
