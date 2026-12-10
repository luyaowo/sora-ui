import * as React from 'react';
import { CloseCircleIcon, ChevronRightIcon } from '@sora-ui/icons';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: 'brand' | 'success' | 'warning' | 'danger' | 'neutral';
  dot?: boolean;
  count?: number | string;
}

export const Badge: React.FC<BadgeProps> = ({
  tone = 'brand',
  dot = false,
  count,
  className = '',
  children,
  ...props
}) => {
  // Anchored corner badge wrapping an icon/avatar
  if (children && (dot || count !== undefined)) {
    return (
      <span className={`sora-badge-anchor ${className}`.trim()} {...props}>
        {children}
        {dot ? (
          <span className="sora-badge-dot" />
        ) : (
          <span className="sora-badge-bubble">{count}</span>
        )}
      </span>
    );
  }
  // Standalone red dot or numeric pill (e.g. inside ListItem)
  if (!children && dot) {
    return <span className={`sora-badge-dot is-inline ${className}`.trim()} {...props} />;
  }
  if (!children && count !== undefined) {
    return (
      <span className={`sora-badge-bubble is-inline ${className}`.trim()} {...props}>
        {count}
      </span>
    );
  }
  return (
    <span className={`sora-badge sora-badge--${tone} ${className}`.trim()} {...props}>
      {children}
    </span>
  );
};

export interface ChipProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean;
  icon?: React.ReactNode;
}

export const Chip: React.FC<ChipProps> = ({ selected = false, icon, className = '', children, ...props }) => (
  <button
    type="button"
    aria-pressed={selected}
    className={`sora-chip ${selected ? 'sora-chip--selected' : ''} ${className}`.trim()}
    {...props}
  >
    {icon}
    {children}
  </button>
);

export interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  loading?: boolean;
  color?: string;
  'aria-label'?: string;
}

export const Switch: React.FC<SwitchProps> = ({
  checked,
  onChange,
  disabled,
  loading = false,
  color,
  'aria-label': ariaLabel,
}) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    aria-label={ariaLabel}
    disabled={disabled || loading}
    className={`sora-switch ${loading ? 'is-loading' : ''}`.trim()}
    style={checked && color ? { background: color } : undefined}
    onClick={() => onChange(!checked)}
  >
    <span className="sora-switch__thumb">
      {loading && <span className="sora-switch__spinner" />}
    </span>
  </button>
);

export interface TabOption {
  value: string;
  label: string;
}

export interface TabsProps {
  options: TabOption[];
  value: string;
  onChange: (value: string) => void;
}

export const Tabs: React.FC<TabsProps> = ({ options, value, onChange }) => (
  <div className="sora-tabs" role="tablist">
    {options.map((opt) => {
      const active = opt.value === value;
      return (
        <button
          key={opt.value}
          type="button"
          role="tab"
          aria-selected={active}
          className={`sora-tabs__item ${active ? 'sora-tabs__item--active' : ''}`.trim()}
          onClick={() => onChange(opt.value)}
        >
          {opt.label}
        </button>
      );
    })}
  </div>
);

export interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  icon?: React.ReactNode;
  showCancel?: boolean;
  cancelText?: string;
  onCancel?: () => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChange,
  placeholder = '搜索…',
  icon,
  showCancel = false,
  cancelText = '取消',
  onCancel,
}) => (
  <div className="sora-search-wrap">
    <div className="sora-search">
      {icon}
      <input
        className="sora-search__input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
      {value && (
        <button
          type="button"
          className="sora-search__clear"
          aria-label="清空"
          onClick={() => onChange('')}
        >
          <CloseCircleIcon size={16} />
        </button>
      )}
    </div>
    {showCancel && (
      <button
        type="button"
        className="sora-search__cancel"
        onClick={() => {
          onChange('');
          onCancel?.();
        }}
      >
        {cancelText}
      </button>
    )}
  </div>
);

export const Card: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ className = '', ...props }) => (
  <div className={`sora-card ${className}`.trim()} {...props} />
);

export interface ListItemProps {
  title: string;
  description?: string;
  extra?: React.ReactNode;
  icon?: React.ReactNode;
  arrow?: boolean;
  onClick?: () => void;
}

export const List: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="sora-list">{children}</div>
);

export const ListItem: React.FC<ListItemProps> = ({
  title,
  description,
  extra,
  icon,
  arrow = true,
  onClick,
}) => (
  <button
    type="button"
    className={`sora-list__item ${description ? 'is-multiline' : ''}`.trim()}
    onClick={onClick}
  >
    <span className="sora-list__left">
      {icon}
      <span className="sora-list__titles">
        <span className="sora-list__title">{title}</span>
        {description && <span className="sora-list__desc">{description}</span>}
      </span>
    </span>
    <span className="sora-list__right">
      {extra}
      {arrow && <ChevronRightIcon size={16} />}
    </span>
  </button>
);
