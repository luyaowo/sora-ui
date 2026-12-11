import * as React from 'react';
import {
  CheckIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  CloseIcon,
} from '@exora-ui/icons';
import type { CascaderNode } from './Extended';

/* --------------------------------------------------------------------------
 * NavBar (导航栏)
 * ------------------------------------------------------------------------ */
export interface NavBarUser {
  name: string;
  subtitle?: string;
  badge?: string;
  avatarText?: string;
  avatarColor?: string;
}

export interface NavBarProps {
  title?: React.ReactNode;
  left?: React.ReactNode;
  leftIcon?: 'back' | 'close' | 'none';
  onLeftClick?: () => void;
  center?: React.ReactNode;
  right?: React.ReactNode;
  user?: NavBarUser;
  bottom?: React.ReactNode;
  bordered?: boolean;
  className?: string;
}

export const NavBar: React.FC<NavBarProps> = ({
  title,
  left,
  leftIcon = 'back',
  onLeftClick,
  center,
  right,
  user,
  bottom,
  bordered = true,
  className = '',
}) => {
  const renderLeftIcon = () => {
    if (left !== undefined) return left;
    if (leftIcon === 'none') return null;
    return (
      <button
        type="button"
        className="exo-navbar__icon-btn"
        aria-label={leftIcon === 'close' ? '关闭' : '返回'}
        onClick={onLeftClick}
      >
        {leftIcon === 'close' ? <CloseIcon size={18} /> : <ChevronLeftIcon size={20} />}
      </button>
    );
  };

  return (
    <div className={`exo-navbar-wrap ${bordered ? 'is-bordered' : ''} ${className}`.trim()}>
      <div className="exo-navbar">
        <div className="exo-navbar__left">
          {renderLeftIcon()}
          {user && (
            <div className="exo-navbar__user">
              <span
                className="exo-navbar__avatar"
                style={{ background: user.avatarColor ?? 'var(--exo-color-primary)' }}
              >
                {user.avatarText ?? user.name.slice(0, 1)}
              </span>
              <div className="exo-navbar__user-meta">
                <div className="exo-navbar__user-row">
                  <span className="exo-navbar__user-name">{user.name}</span>
                  {user.badge && <span className="exo-navbar__user-badge">{user.badge}</span>}
                </div>
                {user.subtitle && <span className="exo-navbar__user-sub">{user.subtitle}</span>}
              </div>
            </div>
          )}
        </div>

        {!user && (
          <div className="exo-navbar__center">
            {center ?? <span className="exo-navbar__title">{title}</span>}
          </div>
        )}

        <div className="exo-navbar__right">{right}</div>
      </div>

      {bottom && <div className="exo-navbar__bottom">{bottom}</div>}
    </div>
  );
};

/* --------------------------------------------------------------------------
 * TabBar (底部标签栏)
 * ------------------------------------------------------------------------ */
export interface TabBarItem {
  key: string;
  label: string;
  icon: React.ReactNode;
  activeIcon?: React.ReactNode;
  badge?: number | boolean;
}

export interface TabBarProps {
  items: TabBarItem[];
  value: string;
  onChange: (key: string) => void;
  className?: string;
}

export const TabBar: React.FC<TabBarProps> = ({ items, value, onChange, className = '' }) => (
  <div className={`exo-tabbar ${className}`.trim()} role="tablist">
    {items.map((item) => {
      const active = item.key === value;
      return (
        <button
          key={item.key}
          type="button"
          role="tab"
          aria-selected={active}
          className={`exo-tabbar__item ${active ? 'exo-tabbar__item--active' : ''}`.trim()}
          onClick={() => onChange(item.key)}
        >
          <span className="exo-tabbar__icon-wrap">
            {active && item.activeIcon ? item.activeIcon : item.icon}
            {item.badge === true && <span className="exo-tabbar__dot" />}
            {typeof item.badge === 'number' && item.badge > 0 && (
              <span className="exo-tabbar__count">{item.badge > 99 ? '99+' : item.badge}</span>
            )}
          </span>
          <span>{item.label}</span>
        </button>
      );
    })}
  </div>
);

/* --------------------------------------------------------------------------
 * Tabs (选项卡: 分段 / 底部指示条 / 导航标签栏)
 * ------------------------------------------------------------------------ */
export interface TabOption {
  value: string;
  label: string;
}

export interface TabsProps {
  options: TabOption[];
  value: string;
  onChange: (value: string) => void;
  variant?: 'segmented' | 'line' | 'nav';
  activeTone?: 'brand' | 'bold' | 'accent';
  scrollable?: boolean;
  left?: React.ReactNode;
  right?: React.ReactNode;
  className?: string;
}

export const Tabs: React.FC<TabsProps> = ({
  options,
  value,
  onChange,
  variant = 'segmented',
  activeTone = 'brand',
  scrollable = false,
  left,
  right,
  className = '',
}) => {
  if (variant === 'segmented') {
    return (
      <div className={`exo-tabs ${className}`.trim()} role="tablist">
        {options.map((opt) => {
          const active = opt.value === value;
          return (
            <button
              key={opt.value}
              type="button"
              role="tab"
              aria-selected={active}
              className={`exo-tabs__item ${active ? 'exo-tabs__item--active' : ''}`.trim()}
              onClick={() => onChange(opt.value)}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    );
  }

  if (variant === 'nav') {
    return (
      <div className={`exo-navtabs ${className}`.trim()}>
        {left && <div className="exo-navtabs__side">{left}</div>}
        <div className="exo-navtabs__list" role="tablist">
          {options.map((opt) => {
            const active = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                role="tab"
                aria-selected={active}
                className={`exo-navtabs__item ${active ? `is-active is-tone-${activeTone}` : ''}`.trim()}
                onClick={() => onChange(opt.value)}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
        {right && <div className="exo-navtabs__side exo-navtabs__side--right">{right}</div>}
      </div>
    );
  }

  return (
    <div
      className={`exo-linetabs ${scrollable ? 'is-scrollable' : ''} ${className}`.trim()}
      role="tablist"
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={active}
            className={`exo-linetabs__item ${active ? 'is-active' : ''}`.trim()}
            onClick={() => onChange(opt.value)}
          >
            <span>{opt.label}</span>
            {active && <span className="exo-linetabs__bar" />}
          </button>
        );
      })}
    </div>
  );
};

/* --------------------------------------------------------------------------
 * DropdownMenu (下拉菜单: 列表 / 列表带按钮 / 标签网格 / 描边标签网格)
 * ------------------------------------------------------------------------ */
export interface DropdownOption {
  value: string;
  label: string;
}

export interface DropdownMenuItem {
  key: string;
  label?: string;
  value: string | string[];
  options: DropdownOption[];
  mode?: 'list' | 'list-actions' | 'tags' | 'tags-outline';
  multiple?: boolean;
  onChange: (value: any) => void;
}

export interface DropdownMenuProps {
  items: DropdownMenuItem[];
  defaultOpenKey?: string | null;
}

export const DropdownMenu: React.FC<DropdownMenuProps> = ({ items, defaultOpenKey = null }) => {
  const [openKey, setOpenKey] = React.useState<string | null>(defaultOpenKey);
  const [draft, setDraft] = React.useState<string | string[] | null>(null);

  const activeItem = items.find((it) => it.key === openKey);

  const openItem = (it: DropdownMenuItem) => {
    if (openKey === it.key) {
      setOpenKey(null);
      setDraft(null);
    } else {
      setOpenKey(it.key);
      setDraft(it.value);
    }
  };

  const getTriggerLabel = (it: DropdownMenuItem) => {
    if (it.label) return it.label;
    if (Array.isArray(it.value)) {
      if (it.value.length === 0) return '筛选';
      if (it.value.length === 1) {
        return it.options.find((o) => o.value === it.value[0])?.label ?? it.value[0];
      }
      return `已选 ${it.value.length} 项`;
    }
    return it.options.find((o) => o.value === it.value)?.label ?? it.value;
  };

  const currentVal = draft !== null ? draft : activeItem?.value ?? '';
  const isSelected = (val: string) =>
    Array.isArray(currentVal) ? currentVal.includes(val) : currentVal === val;

  const handleOptionClick = (it: DropdownMenuItem, optVal: string) => {
    const mode = it.mode ?? 'list';
    if (mode === 'list') {
      it.onChange(optVal);
      setOpenKey(null);
      setDraft(null);
      return;
    }
    if (it.multiple || Array.isArray(it.value)) {
      const prev = Array.isArray(currentVal) ? currentVal : [];
      const next = prev.includes(optVal) ? prev.filter((v) => v !== optVal) : [...prev, optVal];
      setDraft(next);
    } else {
      setDraft(optVal);
    }
  };

  const handleReset = (it: DropdownMenuItem) => {
    if (it.multiple || Array.isArray(it.value)) {
      setDraft([]);
    } else {
      setDraft(it.options[0]?.value ?? '');
    }
  };

  const handleConfirm = (it: DropdownMenuItem) => {
    if (draft !== null) {
      it.onChange(draft);
    }
    setOpenKey(null);
    setDraft(null);
  };

  const activeMode = activeItem?.mode ?? 'list';

  return (
    <div className="exo-dropdown">
      <div className="exo-dropdown__bar">
        {items.map((it) => {
          const isOpen = it.key === openKey;
          return (
            <button
              key={it.key}
              type="button"
              className={`exo-dropdown__trigger ${isOpen ? 'is-open' : ''}`}
              onClick={() => openItem(it)}
            >
              <span>{getTriggerLabel(it)}</span>
              <ChevronDownIcon size={14} className="exo-dropdown__arrow" />
            </button>
          );
        })}
      </div>

      {activeItem && (
        <div className="exo-dropdown__panel">
          {activeMode === 'tags' || activeMode === 'tags-outline' ? (
            <div className="exo-dropdown__tags">
              {activeItem.options.map((opt) => {
                const selected = isSelected(opt.value);
                return (
                  <button
                    key={opt.value}
                    type="button"
                    className={`exo-dropdown__tag ${selected ? 'is-selected' : ''} ${activeMode === 'tags-outline' ? 'is-outline' : ''}`.trim()}
                    onClick={() => handleOptionClick(activeItem, opt.value)}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          ) : (
            activeItem.options.map((opt) => {
              const selected = isSelected(opt.value);
              return (
                <button
                  key={opt.value}
                  type="button"
                  className={`exo-dropdown__option ${selected ? 'is-selected' : ''}`}
                  onClick={() => handleOptionClick(activeItem, opt.value)}
                >
                  <span>{opt.label}</span>
                  {selected && <CheckIcon size={15} color="var(--exo-color-primary)" />}
                </button>
              );
            })
          )}

          {activeMode !== 'list' && (
            <div className="exo-dropdown__footer">
              <button
                type="button"
                className="exo-dropdown__btn-reset"
                onClick={() => handleReset(activeItem)}
              >
                重置
              </button>
              <button
                type="button"
                className="exo-dropdown__btn-confirm"
                onClick={() => handleConfirm(activeItem)}
              >
                确定
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

/* --------------------------------------------------------------------------
 * CascaderMenu (级联菜单: 两级 / 三级 / 自定义列宽 + 重置与确定)
 * ------------------------------------------------------------------------ */
export interface CascaderMenuProps {
  triggers: string[];
  options: CascaderNode[];
  value: string[];
  columnWidths?: string[];
  defaultOpen?: boolean;
  onChange: (path: string[], labels: string[]) => void;
  onReset?: () => void;
}

const ResetSvg = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path
      d="M3.2 8a4.8 4.8 0 1 0 1.4-3.4L3 6.2M3 2.8v3.4h3.4"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const CascaderMenu: React.FC<CascaderMenuProps> = ({
  triggers,
  options,
  value,
  columnWidths,
  defaultOpen = true,
  onChange,
  onReset,
}) => {
  const [open, setOpen] = React.useState(defaultOpen);
  const [draft, setDraft] = React.useState<string[]>(value);

  React.useEffect(() => {
    setDraft(value);
  }, [value]);

  const depth = triggers.length;

  // Build columns based on current draft path
  const columns: CascaderNode[][] = [];
  let cursor: CascaderNode[] | undefined = options;
  for (let level = 0; level < depth; level++) {
    columns.push(cursor ?? []);
    const selectedVal: string | undefined = draft[level] ?? cursor?.[0]?.value;
    const hit: CascaderNode | undefined = cursor?.find((n) => n.value === selectedVal) ?? cursor?.[0];
    cursor = hit?.children;
  }

  const handleSelect = (level: number, node: CascaderNode) => {
    const next = [...draft.slice(0, level), node.value];
    // Auto-select first child for deeper levels so columns stay populated
    let cur = node.children;
    while (cur && cur.length > 0 && next.length < depth) {
      next.push(cur[0].value);
      cur = cur[0].children;
    }
    setDraft(next);
  };

  const resolveLabels = (path: string[]) => {
    const labels: string[] = [];
    let cur: CascaderNode[] | undefined = options;
    for (const v of path) {
      const hit: CascaderNode | undefined = cur?.find((n) => n.value === v);
      if (hit) {
        labels.push(hit.label);
        cur = hit.children;
      }
    }
    return labels;
  };

  const handleReset = () => {
    const initial: string[] = [];
    let cur: CascaderNode[] | undefined = options;
    while (cur && cur.length > 0 && initial.length < depth) {
      initial.push(cur[0].value);
      cur = cur[0].children;
    }
    setDraft(initial);
    onReset?.();
  };

  const handleConfirm = () => {
    onChange(draft, resolveLabels(draft));
    setOpen(false);
  };

  return (
    <div className="exo-cascadermenu">
      <div className="exo-dropdown__bar">
        {triggers.map((t, idx) => (
          <button
            key={idx}
            type="button"
            className={`exo-dropdown__trigger ${open && idx === 0 ? 'is-open' : ''}`}
            onClick={() => setOpen((v) => !v)}
          >
            <span>{t}</span>
            <ChevronDownIcon size={14} className="exo-dropdown__arrow" />
          </button>
        ))}
      </div>

      {open && (
        <div className="exo-cascadermenu__panel">
          <div className="exo-cascadermenu__cols">
            {columns.map((col, level) => {
              const isLast = level === depth - 1;
              const widthStyle = columnWidths?.[level]
                ? { flex: `0 0 ${columnWidths[level]}` }
                : { flex: 1 };
              return (
                <div
                  key={level}
                  className={`exo-cascadermenu__col exo-cascadermenu__col--${level} ${isLast ? 'is-last' : ''}`}
                  style={widthStyle}
                >
                  {col.map((node) => {
                    const selected = draft[level] === node.value;
                    return (
                      <button
                        key={node.value}
                        type="button"
                        className={`exo-cascadermenu__item ${selected ? 'is-selected' : ''}`}
                        onClick={() => handleSelect(level, node)}
                      >
                        <span className="exo-cascadermenu__label">{node.label}</span>
                        {isLast && selected && <CheckIcon size={14} color="var(--exo-color-primary)" />}
                      </button>
                    );
                  })}
                </div>
              );
            })}
          </div>

          <div className="exo-cascadermenu__footer">
            <button type="button" className="exo-cascadermenu__reset" onClick={handleReset}>
              <ResetSvg />
              <span>重置</span>
            </button>
            <button type="button" className="exo-cascadermenu__confirm" onClick={handleConfirm}>
              确定
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
