import * as React from 'react';
import {
  SuccessCircleIcon,
  AlertCircleIcon,
  AttentionCircleIcon,
  LoadingIcon,
} from '@sora-ui/icons';

/* --------------------------------------------------------------------------
 * Dialog (supports standard, single-action, vertical actions, input, illustration, primary CTA)
 * ------------------------------------------------------------------------ */
export interface DialogProps {
  open: boolean;
  title?: string;
  content?: React.ReactNode;
  illustrationSrc?: string;
  confirmText?: string;
  cancelText?: string;
  danger?: boolean;
  buttonLayout?: 'horizontal' | 'vertical' | 'cta';
  extraActionText?: string;
  inputPlaceholder?: string;
  inputValue?: string;
  onInputChange?: (value: string) => void;
  contained?: boolean;
  onConfirm?: () => void;
  onExtraAction?: () => void;
  onCancel?: () => void;
}

export const Dialog: React.FC<DialogProps> = ({
  open,
  title,
  content,
  illustrationSrc,
  confirmText = '确定',
  cancelText,
  danger = false,
  buttonLayout = 'horizontal',
  extraActionText,
  inputPlaceholder,
  inputValue = '',
  onInputChange,
  contained = false,
  onConfirm,
  onExtraAction,
  onCancel,
}) => {
  if (!open) return null;
  return (
    <div className={`sora-overlay ${contained ? 'sora-overlay--contained' : ''}`} role="dialog" aria-modal="true">
      <div className="sora-overlay__backdrop" onClick={onCancel} />
      <div className="sora-dialog">
        <div className="sora-dialog__body">
          {illustrationSrc && (
            <img className="sora-dialog__illus" src={illustrationSrc} alt="" width={60} height={60} />
          )}
          {title && <div className="sora-dialog__title">{title}</div>}
          {content && <div className="sora-dialog__content">{content}</div>}
          {inputPlaceholder && (
            <input
              className="sora-dialog__input"
              value={inputValue}
              placeholder={inputPlaceholder}
              onChange={(e) => onInputChange?.(e.target.value)}
            />
          )}
        </div>

        {buttonLayout === 'cta' ? (
          <div className="sora-dialog__cta-wrap">
            <button type="button" className="sora-btn sora-btn--primary sora-btn--md sora-btn--pill sora-btn--block" onClick={onConfirm}>
              {confirmText}
            </button>
            {cancelText && (
              <button type="button" className="sora-dialog__sublink" onClick={onCancel}>
                {cancelText}
              </button>
            )}
          </div>
        ) : (
          <div className={`sora-dialog__actions ${buttonLayout === 'vertical' ? 'is-vertical' : ''}`}>
            {buttonLayout === 'vertical' ? (
              <>
                <button type="button" className={`sora-dialog__btn ${danger ? 'is-danger' : 'is-primary'}`} onClick={onConfirm}>
                  {confirmText}
                </button>
                {extraActionText && (
                  <button type="button" className="sora-dialog__btn is-primary" onClick={onExtraAction}>
                    {extraActionText}
                  </button>
                )}
                {cancelText && (
                  <button type="button" className="sora-dialog__btn" onClick={onCancel}>
                    {cancelText}
                  </button>
                )}
              </>
            ) : (
              <>
                {cancelText && (
                  <button type="button" className="sora-dialog__btn" onClick={onCancel}>
                    {cancelText}
                  </button>
                )}
                <button
                  type="button"
                  className={`sora-dialog__btn ${danger ? 'is-danger' : 'is-primary'}`}
                  onClick={onConfirm}
                >
                  {confirmText}
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

/* --------------------------------------------------------------------------
 * ActionSheet (list actions + optional icon & disabled state)
 * ------------------------------------------------------------------------ */
export interface ActionSheetItem {
  key: string;
  label: string;
  description?: string;
  icon?: React.ReactNode;
  danger?: boolean;
  disabled?: boolean;
}

export interface ActionSheetProps {
  open: boolean;
  title?: string;
  actions: ActionSheetItem[];
  cancelText?: string;
  contained?: boolean;
  onSelect: (key: string) => void;
  onClose: () => void;
}

export const ActionSheet: React.FC<ActionSheetProps> = ({
  open,
  title,
  actions,
  cancelText = '取消',
  contained = false,
  onSelect,
  onClose,
}) => {
  if (!open) return null;
  return (
    <div className={`sora-overlay sora-overlay--bottom ${contained ? 'sora-overlay--contained' : ''}`} role="dialog" aria-modal="true">
      <div className="sora-overlay__backdrop" onClick={onClose} />
      <div className="sora-sheet">
        {title && <div className="sora-sheet__title">{title}</div>}
        <div className="sora-sheet__list">
          {actions.map((act) => (
            <button
              key={act.key}
              type="button"
              disabled={act.disabled}
              className={`sora-sheet__item ${act.danger ? 'is-danger' : ''} ${act.icon ? 'has-icon' : ''}`}
              onClick={() => {
                onSelect(act.key);
                onClose();
              }}
            >
              <span className="sora-sheet__row">
                {act.icon}
                <span>{act.label}</span>
              </span>
              {act.description && <span className="sora-sheet__desc">{act.description}</span>}
            </button>
          ))}
        </div>
        <button type="button" className="sora-sheet__cancel" onClick={onClose}>
          {cancelText}
        </button>
      </div>
    </div>
  );
};

/* --------------------------------------------------------------------------
 * ShareSheet / ActivitySheet (4-column icon grid)
 * ------------------------------------------------------------------------ */
export interface ShareSheetOption {
  key: string;
  label: string;
  icon: React.ReactNode;
  bg?: string;
}

export interface ShareSheetProps {
  open: boolean;
  title?: string;
  options: ShareSheetOption[];
  cancelText?: string;
  contained?: boolean;
  onSelect: (key: string) => void;
  onClose: () => void;
}

export const ShareSheet: React.FC<ShareSheetProps> = ({
  open,
  title = '分享到',
  options,
  cancelText = '取消',
  contained = false,
  onSelect,
  onClose,
}) => {
  if (!open) return null;
  return (
    <div className={`sora-overlay sora-overlay--bottom ${contained ? 'sora-overlay--contained' : ''}`} role="dialog" aria-modal="true">
      <div className="sora-overlay__backdrop" onClick={onClose} />
      <div className="sora-sheet">
        {title && <div className="sora-sheet__title">{title}</div>}
        <div className="sora-share__grid">
          {options.map((opt) => (
            <button
              key={opt.key}
              type="button"
              className="sora-share__item"
              onClick={() => {
                onSelect(opt.key);
                onClose();
              }}
            >
              <span className="sora-share__circle" style={{ background: opt.bg ?? 'var(--sora-surface-subtle)' }}>
                {opt.icon}
              </span>
              <span className="sora-share__label">{opt.label}</span>
            </button>
          ))}
        </div>
        <button type="button" className="sora-sheet__cancel" onClick={onClose}>
          {cancelText}
        </button>
      </div>
    </div>
  );
};

/* --------------------------------------------------------------------------
 * Toast (inline pill + vertical HUD box)
 * ------------------------------------------------------------------------ */
export interface ToastProps {
  open: boolean;
  message: string;
  type?: 'info' | 'success' | 'warning' | 'danger' | 'loading';
  layout?: 'horizontal' | 'vertical';
  contained?: boolean;
}

export const Toast: React.FC<ToastProps> = ({
  open,
  message,
  type = 'info',
  layout = 'horizontal',
  contained = false,
}) => {
  if (!open) return null;
  const iconSize = layout === 'vertical' ? 28 : 18;
  return (
    <div className={`sora-toast-wrap ${contained ? 'sora-toast-wrap--contained' : ''}`} role="status">
      <div className={`sora-toast ${layout === 'vertical' ? 'sora-toast--vertical' : ''}`}>
        {type === 'success' && <SuccessCircleIcon size={iconSize} color="#45D6BA" />}
        {type === 'warning' && <AttentionCircleIcon size={iconSize} color="#F7C359" />}
        {type === 'danger' && <AlertCircleIcon size={iconSize} color="#FF7363" />}
        {type === 'loading' && <LoadingIcon size={iconSize} color="#FFFFFF" className="sora-spin" />}
        <span>{message}</span>
      </div>
    </div>
  );
};
