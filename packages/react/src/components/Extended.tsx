import * as React from 'react';
import {
  AddIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  CloseIcon,
} from '@sora-ui/icons';

/* --------------------------------------------------------------------------
 * Overlay (背景遮罩 / Alpha)
 * ------------------------------------------------------------------------ */
export interface OverlayProps {
  open: boolean;
  opacity?: 'light' | 'medium' | 'dark';
  contained?: boolean;
  onClick?: () => void;
  children?: React.ReactNode;
}

export const Overlay: React.FC<OverlayProps> = ({
  open,
  opacity = 'medium',
  contained = false,
  onClick,
  children,
}) => {
  if (!open) return null;
  return (
    <div
      className={`sora-overlay sora-overlay--${opacity} ${contained ? 'sora-overlay--contained' : ''}`}
      onClick={onClick}
    >
      <div className="sora-overlay__inner" onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>
  );
};

/* --------------------------------------------------------------------------
 * DropdownMenu (下拉菜单)
 * ------------------------------------------------------------------------ */
export interface DropdownOption {
  value: string;
  label: string;
}

export interface DropdownMenuProps {
  items: {
    key: string;
    value: string;
    options: DropdownOption[];
    onChange: (value: string) => void;
  }[];
}

export const DropdownMenu: React.FC<DropdownMenuProps> = ({ items }) => {
  const [openKey, setOpenKey] = React.useState<string | null>(null);
  const activeItem = items.find((it) => it.key === openKey);

  return (
    <div className="sora-dropdown">
      <div className="sora-dropdown__bar">
        {items.map((it) => {
          const isOpen = it.key === openKey;
          const currentLabel = it.options.find((o) => o.value === it.value)?.label ?? it.value;
          return (
            <button
              key={it.key}
              type="button"
              className={`sora-dropdown__trigger ${isOpen ? 'is-open' : ''}`}
              onClick={() => setOpenKey(isOpen ? null : it.key)}
            >
              <span>{currentLabel}</span>
              <ChevronDownIcon size={14} className="sora-dropdown__arrow" />
            </button>
          );
        })}
      </div>

      {activeItem && (
        <div className="sora-dropdown__panel">
          {activeItem.options.map((opt) => {
            const selected = opt.value === activeItem.value;
            return (
              <button
                key={opt.value}
                type="button"
                className={`sora-dropdown__option ${selected ? 'is-selected' : ''}`}
                onClick={() => {
                  activeItem.onChange(opt.value);
                  setOpenKey(null);
                }}
              >
                <span>{opt.label}</span>
                {selected && <CheckIcon size={15} color="var(--sora-color-primary)" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

/* --------------------------------------------------------------------------
 * Cascader (级联选择器)
 * ------------------------------------------------------------------------ */
export interface CascaderNode {
  value: string;
  label: string;
  children?: CascaderNode[];
}

export interface CascaderProps {
  open: boolean;
  title?: string;
  options: CascaderNode[];
  value: string[];
  contained?: boolean;
  onChange: (path: string[], labels: string[]) => void;
  onClose: () => void;
}

export const Cascader: React.FC<CascaderProps> = ({
  open,
  title = '请选择地区',
  options,
  value,
  contained = false,
  onChange,
  onClose,
}) => {
  const [path, setPath] = React.useState<string[]>(value);
  const [level, setLevel] = React.useState(0);

  React.useEffect(() => {
    if (open) {
      setPath(value);
      setLevel(0);
    }
  }, [open, value]);

  if (!open) return null;

  // Resolve options at each selected level
  const tabs: { label: string; list: CascaderNode[] }[] = [];
  let cursor: CascaderNode[] | undefined = options;
  let i = 0;
  while (cursor && cursor.length > 0) {
    const picked = cursor.find((n) => n.value === path[i]);
    tabs.push({ label: picked ? picked.label : '请选择', list: cursor });
    if (!picked || !picked.children?.length) break;
    cursor = picked.children;
    i += 1;
  }

  const safeLevel = Math.min(level, tabs.length - 1);
  const currentList = tabs[safeLevel]?.list ?? [];

  const handlePick = (node: CascaderNode) => {
    const nextPath = [...path.slice(0, safeLevel), node.value];
    setPath(nextPath);
    if (node.children && node.children.length > 0) {
      setLevel(safeLevel + 1);
    } else {
      const labels: string[] = [];
      let cur: CascaderNode[] | undefined = options;
      for (const v of nextPath) {
        const hit = cur?.find((n) => n.value === v);
        if (hit) {
          labels.push(hit.label);
          cur = hit.children;
        }
      }
      onChange(nextPath, labels);
      onClose();
    }
  };

  return (
    <div className={`sora-overlay sora-overlay--bottom ${contained ? 'sora-overlay--contained' : ''}`} role="dialog" aria-modal="true">
      <div className="sora-overlay__backdrop" onClick={onClose} />
      <div className="sora-picker">
        <div className="sora-picker__head">
          <span className="sora-picker__title">{title}</span>
          <button type="button" className="sora-picker__close" aria-label="关闭" onClick={onClose}>
            <CloseIcon size={18} />
          </button>
        </div>
        <div className="sora-cascader__tabs">
          {tabs.map((t, idx) => (
            <button
              key={idx}
              type="button"
              className={`sora-cascader__tab ${idx === safeLevel ? 'is-active' : ''}`}
              onClick={() => setLevel(idx)}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="sora-cascader__list">
          {currentList.map((node) => {
            const selected = path[safeLevel] === node.value;
            return (
              <button
                key={node.value}
                type="button"
                className={`sora-cascader__opt ${selected ? 'is-selected' : ''}`}
                onClick={() => handlePick(node)}
              >
                <span>{node.label}</span>
                {selected ? (
                  <CheckIcon size={15} color="var(--sora-color-primary)" />
                ) : node.children?.length ? (
                  <ChevronRightIcon size={14} color="var(--sora-text-tertiary)" />
                ) : null}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/* --------------------------------------------------------------------------
 * Picker (选择器)
 * ------------------------------------------------------------------------ */
export interface PickerProps {
  open: boolean;
  title?: string;
  options: { value: string; label: string }[];
  columns?: { value: string; label: string }[][];
  value: string;
  multiValue?: string[];
  contained?: boolean;
  inline?: boolean;
  onConfirm: (value: string) => void;
  onMultiConfirm?: (values: string[]) => void;
  onClose: () => void;
}

export const Picker: React.FC<PickerProps> = ({
  open,
  title = '',
  options,
  columns,
  value,
  multiValue,
  contained = false,
  inline = false,
  onConfirm,
  onMultiConfirm,
  onClose,
}) => {
  const [draft, setDraft] = React.useState(value);
  const [multiDraft, setMultiDraft] = React.useState<string[]>(multiValue ?? []);

  React.useEffect(() => {
    if (open || inline) {
      setDraft(value);
      if (multiValue) setMultiDraft(multiValue);
    }
  }, [open, inline, value, multiValue]);

  if (!open && !inline) return null;

  const isMulti = Boolean(columns && columns.length > 0);
  const panel = (
    <div className={`sora-picker ${inline ? 'sora-picker--inline' : ''}`.trim()}>
      <div className="sora-picker__head">
        <button type="button" className="sora-picker__action" onClick={onClose}>
          取消
        </button>
        <span className="sora-picker__title">{title}</span>
        <button
          type="button"
          className="sora-picker__action is-primary"
          onClick={() => {
            if (isMulti) {
              onMultiConfirm?.(multiDraft);
            } else {
              onConfirm(draft);
            }
            if (!inline) onClose();
          }}
        >
          确定
        </button>
      </div>
      {isMulti ? (
        <div className="sora-datepicker__cols">
          {columns!.map((col, colIdx) => (
            <div key={colIdx} className="sora-picker__wheel">
              {col.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  className={`sora-picker__item ${multiDraft[colIdx] === opt.value ? 'is-selected' : ''}`}
                  onClick={() => {
                    const next = [...multiDraft];
                    next[colIdx] = opt.value;
                    setMultiDraft(next);
                  }}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          ))}
        </div>
      ) : (
        <div className="sora-picker__wheel">
          {options.map((opt) => (
            <button
              key={opt.value}
              type="button"
              className={`sora-picker__item ${opt.value === draft ? 'is-selected' : ''}`}
              onClick={() => setDraft(opt.value)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );

  if (inline) return panel;

  return (
    <div className={`sora-overlay sora-overlay--bottom ${contained ? 'sora-overlay--contained' : ''}`} role="dialog" aria-modal="true">
      <div className="sora-overlay__backdrop" onClick={onClose} />
      {panel}
    </div>
  );
};

/* --------------------------------------------------------------------------
 * DatePicker (日期选择器: 日期时间 / 年月日 / 时间 / 12小时制)
 * ------------------------------------------------------------------------ */
export interface DatePickerProps {
  open: boolean;
  title?: string;
  mode?: 'date' | 'datetime' | 'time' | 'time12';
  value: [number, number, number]; // [year, month, day]
  contained?: boolean;
  inline?: boolean;
  onConfirm: (value: [number, number, number]) => void;
  onClose: () => void;
}

const YEARS = [2024, 2025, 2026, 2027, 2028];
const MONTHS = Array.from({ length: 12 }, (_, i) => i + 1);
const DAYS = Array.from({ length: 28 }, (_, i) => i + 1);
const HOURS = Array.from({ length: 24 }, (_, i) => i);
const HOURS12 = Array.from({ length: 12 }, (_, i) => i + 1);
const MINS = [0, 10, 20, 30, 40, 50];

export const DatePicker: React.FC<DatePickerProps> = ({
  open,
  title = '选择日期',
  mode = 'date',
  value,
  contained = false,
  inline = false,
  onConfirm,
  onClose,
}) => {
  const [draft, setDraft] = React.useState<[number, number, number]>(value);
  const [hour, setHour] = React.useState(10);
  const [min, setMin] = React.useState(30);
  const [meridiem, setMeridiem] = React.useState<'am' | 'pm'>('am');

  React.useEffect(() => {
    if (open || inline) setDraft(value);
  }, [open, inline, value]);

  if (!open && !inline) return null;

  const panel = (
    <div className={`sora-picker ${inline ? 'sora-picker--inline' : ''}`.trim()}>
      <div className="sora-picker__head">
        <button type="button" className="sora-picker__action" onClick={onClose}>
          取消
        </button>
        <span className="sora-picker__title">{title}</span>
        <button
          type="button"
          className="sora-picker__action is-primary"
          onClick={() => {
            onConfirm(draft);
            if (!inline) onClose();
          }}
        >
          确定
        </button>
      </div>
      <div className="sora-datepicker__cols">
        {(mode === 'date' || mode === 'datetime') && (
          <>
            <div className="sora-picker__wheel">
              {YEARS.map((y) => (
                <button
                  key={y}
                  type="button"
                  className={`sora-picker__item ${draft[0] === y ? 'is-selected' : ''}`}
                  onClick={() => setDraft([y, draft[1], draft[2]])}
                >
                  {y}年
                </button>
              ))}
            </div>
            <div className="sora-picker__wheel">
              {MONTHS.map((m) => (
                <button
                  key={m}
                  type="button"
                  className={`sora-picker__item ${draft[1] === m ? 'is-selected' : ''}`}
                  onClick={() => setDraft([draft[0], m, draft[2]])}
                >
                  {String(m).padStart(2, '0')}月
                </button>
              ))}
            </div>
            <div className="sora-picker__wheel">
              {DAYS.map((d) => (
                <button
                  key={d}
                  type="button"
                  className={`sora-picker__item ${draft[2] === d ? 'is-selected' : ''}`}
                  onClick={() => setDraft([draft[0], draft[1], d])}
                >
                  {String(d).padStart(2, '0')}日
                </button>
              ))}
            </div>
          </>
        )}
        {(mode === 'datetime' || mode === 'time' || mode === 'time12') && (
          <>
            <div className="sora-picker__wheel">
              {(mode === 'time12' ? HOURS12 : HOURS).map((h) => (
                <button
                  key={h}
                  type="button"
                  className={`sora-picker__item ${hour === h ? 'is-selected' : ''}`}
                  onClick={() => setHour(h)}
                >
                  {String(h).padStart(2, '0')}时
                </button>
              ))}
            </div>
            <div className="sora-picker__wheel">
              {MINS.map((m) => (
                <button
                  key={m}
                  type="button"
                  className={`sora-picker__item ${min === m ? 'is-selected' : ''}`}
                  onClick={() => setMin(m)}
                >
                  {String(m).padStart(2, '0')}分
                </button>
              ))}
            </div>
          </>
        )}
        {mode === 'time12' && (
          <div className="sora-picker__wheel">
            {([
              ['am', '上午'],
              ['pm', '下午'],
            ] as const).map(([k, label]) => (
              <button
                key={k}
                type="button"
                className={`sora-picker__item ${meridiem === k ? 'is-selected' : ''}`}
                onClick={() => setMeridiem(k)}
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  if (inline) return panel;

  return (
    <div className={`sora-overlay sora-overlay--bottom ${contained ? 'sora-overlay--contained' : ''}`} role="dialog" aria-modal="true">
      <div className="sora-overlay__backdrop" onClick={onClose} />
      {panel}
    </div>
  );
};

/* --------------------------------------------------------------------------
 * Upload (图片/文件上传: 基础 / 相机 / 加载中 / 失败 / 占位)
 * ------------------------------------------------------------------------ */
export interface UploadFileItem {
  id: string;
  label: string;
  color: string;
  status?: 'done' | 'loading' | 'error' | 'placeholder';
}

export interface UploadProps {
  files: UploadFileItem[];
  maxCount?: number;
  addIcon?: 'plus' | 'camera';
  onAdd: () => void;
  onRemove: (id: string) => void;
}

const CameraSvg = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M4 8.5A2.5 2.5 0 0 1 6.5 6H8l1.2-1.8A1.5 1.5 0 0 1 10.45 3.5h3.1a1.5 1.5 0 0 1 1.25.7L16 6h1.5A2.5 2.5 0 0 1 20 8.5v9a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17.5v-9Z"
      stroke="currentColor"
      strokeWidth="1.6"
    />
    <circle cx="12" cy="13" r="3.2" stroke="currentColor" strokeWidth="1.6" />
  </svg>
);

export const Upload: React.FC<UploadProps> = ({
  files,
  maxCount = 4,
  addIcon = 'plus',
  onAdd,
  onRemove,
}) => (
  <div className="sora-upload">
    {files.map((f) => {
      const status = f.status ?? 'done';
      return (
        <div
          key={f.id}
          className={`sora-upload__item is-${status}`}
          style={status === 'done' ? { background: f.color } : undefined}
        >
          {status === 'loading' ? (
            <div className="sora-upload__state">
              <span className="sora-upload__spinner" />
              <span>Loading</span>
            </div>
          ) : status === 'error' ? (
            <div className="sora-upload__state is-error">
              <span>加载失败</span>
            </div>
          ) : status === 'placeholder' ? (
            <div className="sora-upload__state">
              <span>占位图</span>
            </div>
          ) : (
            <span className="sora-upload__name">{f.label}</span>
          )}
          {status === 'done' && (
            <button
              type="button"
              className="sora-upload__remove"
              aria-label="删除"
              onClick={() => onRemove(f.id)}
            >
              <CloseIcon size={11} color="#ffffff" />
            </button>
          )}
        </div>
      );
    })}
    {files.length < maxCount && (
      <button type="button" className="sora-upload__add" onClick={onAdd}>
        {addIcon === 'camera' ? <CameraSvg /> : <AddIcon size={22} />}
        <span>{addIcon === 'camera' ? '拍照' : '上传'}</span>
      </button>
    )}
  </div>
);

/* --------------------------------------------------------------------------
 * Popover (气泡)
 * ------------------------------------------------------------------------ */
export interface PopoverProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  actions?: { key: string; label: string; icon?: React.ReactNode }[];
  content?: React.ReactNode;
  onSelect?: (key: string) => void;
  theme?: 'dark' | 'light';
  children: React.ReactNode;
}

export const Popover: React.FC<PopoverProps> = ({
  open,
  onOpenChange,
  actions = [],
  content,
  onSelect,
  theme = 'dark',
  children,
}) => (
  <div className="sora-popover-wrap">
    <div onClick={() => onOpenChange(!open)}>{children}</div>
    {open && (
      <div className={`sora-popover sora-popover--${theme}`} role="menu">
        <span className="sora-popover__arrow" />
        {content ? (
          <div className="sora-popover__text">{content}</div>
        ) : (
          actions.map((a) => (
            <button
              key={a.key}
              type="button"
              className="sora-popover__item"
              onClick={() => {
                onSelect?.(a.key);
                onOpenChange(false);
              }}
            >
              {a.icon}
              <span>{a.label}</span>
            </button>
          ))
        )}
      </div>
    )}
  </div>
);
