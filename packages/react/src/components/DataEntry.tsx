import * as React from 'react';
import {
  AddIcon,
  MinusIcon,
  CheckIcon,
  CloseCircleIcon,
  StarIcon,
  Star2Icon,
} from '@exora-ui/icons';

/* --------------------------------------------------------------------------
 * Input
 * ------------------------------------------------------------------------ */
export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  clearable?: boolean;
  error?: string;
  suffix?: React.ReactNode;
  layout?: 'vertical' | 'horizontal';
  required?: boolean;
  showCount?: boolean;
  unit?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  value,
  onChange,
  clearable = true,
  error,
  suffix,
  layout = 'vertical',
  required = false,
  showCount = false,
  unit,
  maxLength,
  className = '',
  ...props
}) => {
  if (layout === 'horizontal') {
    return (
      <div className={`exo-cell-input ${error ? 'is-error' : ''} ${className}`.trim()}>
        {label && (
          <label className="exo-cell-input__label">
            <span>{label}</span>
            {required && <span className="exo-field__req">*</span>}
          </label>
        )}
        <div className="exo-cell-input__main">
          <div className="exo-cell-input__row">
            <input
              className="exo-input__el"
              value={value}
              maxLength={maxLength}
              onChange={(e) => onChange(e.target.value)}
              {...props}
            />
            {showCount && maxLength && (
              <span className="exo-cell-input__count">
                {value.length}/{maxLength}
              </span>
            )}
            {clearable && value && !props.disabled && (
              <button
                type="button"
                className="exo-input__clear"
                aria-label="清空"
                onClick={() => onChange('')}
              >
                <CloseCircleIcon size={15} />
              </button>
            )}
            {unit && <span className="exo-cell-input__unit">{unit}</span>}
            {suffix}
          </div>
          {error && <div className="exo-field__error">{error}</div>}
        </div>
      </div>
    );
  }

  return (
    <div className={`exo-field ${error ? 'exo-field--error' : ''} ${className}`.trim()}>
      {label && (
        <label className="exo-field__label">
          {label}
          {required && <span className="exo-field__req">*</span>}
        </label>
      )}
      <div className="exo-input">
        <input
          className="exo-input__el"
          value={value}
          maxLength={maxLength}
          onChange={(e) => onChange(e.target.value)}
          {...props}
        />
        {showCount && maxLength && (
          <span className="exo-cell-input__count">
            {value.length}/{maxLength}
          </span>
        )}
        {clearable && value && !props.disabled && (
          <button
            type="button"
            className="exo-input__clear"
            aria-label="清空"
            onClick={() => onChange('')}
          >
            <CloseCircleIcon size={16} />
          </button>
        )}
        {unit && <span className="exo-cell-input__unit">{unit}</span>}
        {suffix}
      </div>
      {error && <div className="exo-field__error">{error}</div>}
    </div>
  );
};

/* --------------------------------------------------------------------------
 * Textarea
 * ------------------------------------------------------------------------ */
export interface TextareaProps extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'onChange'> {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  maxLength?: number;
  showCount?: boolean;
  error?: string;
}

export const Textarea: React.FC<TextareaProps> = ({
  label,
  value,
  onChange,
  maxLength,
  showCount = true,
  error,
  rows = 3,
  className = '',
  ...props
}) => (
  <div className={`exo-field ${error ? 'exo-field--error' : ''} ${className}`.trim()}>
    {label && <label className="exo-field__label">{label}</label>}
    <div className={`exo-textarea ${props.disabled ? 'is-disabled' : ''}`.trim()}>
      <textarea
        className="exo-textarea__el"
        value={value}
        rows={rows}
        maxLength={maxLength}
        onChange={(e) => onChange(e.target.value)}
        {...props}
      />
      {showCount && maxLength && (
        <div className="exo-textarea__count">
          {value.length}/{maxLength}
        </div>
      )}
    </div>
    {error && <div className="exo-field__error">{error}</div>}
  </div>
);

/* --------------------------------------------------------------------------
 * Checkbox
 * ------------------------------------------------------------------------ */
export interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: React.ReactNode;
  shape?: 'square' | 'round';
  placement?: 'left' | 'right';
  disabled?: boolean;
}

export const Checkbox: React.FC<CheckboxProps> = ({
  checked,
  onChange,
  label,
  shape = 'round',
  placement = 'left',
  disabled = false,
}) => (
  <button
    type="button"
    role="checkbox"
    aria-checked={checked}
    disabled={disabled}
    className={`exo-check ${checked ? 'is-checked' : ''} ${placement === 'right' ? 'is-right' : ''}`.trim()}
    onClick={() => onChange(!checked)}
  >
    {placement === 'right' && label && <span className="exo-check__label">{label}</span>}
    <span className={`exo-check__box exo-check__box--${shape}`}>
      {checked && <CheckIcon size={13} color="#ffffff" />}
    </span>
    {placement === 'left' && label && <span className="exo-check__label">{label}</span>}
  </button>
);

/* --------------------------------------------------------------------------
 * Radio
 * ------------------------------------------------------------------------ */
export interface RadioOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface RadioGroupProps {
  options: RadioOption[];
  value: string;
  onChange: (value: string) => void;
  direction?: 'vertical' | 'horizontal';
  variant?: 'dot' | 'check';
}

export const RadioGroup: React.FC<RadioGroupProps> = ({
  options,
  value,
  onChange,
  direction = 'vertical',
  variant = 'dot',
}) => (
  <div className={`exo-radio-group exo-radio-group--${direction} exo-radio-group--${variant}`} role="radiogroup">
    {options.map((opt) => {
      const checked = opt.value === value;
      return (
        <button
          key={opt.value}
          type="button"
          role="radio"
          aria-checked={checked}
          disabled={opt.disabled}
          className={`exo-radio ${checked ? 'is-checked' : ''} ${variant === 'check' ? 'is-check' : ''}`.trim()}
          onClick={() => onChange(opt.value)}
        >
          {variant === 'dot' && <span className="exo-radio__dot" />}
          <span className="exo-check__label">{opt.label}</span>
          {variant === 'check' && checked && <CheckIcon size={15} color="var(--exo-color-primary)" />}
        </button>
      );
    })}
  </div>
);

/* --------------------------------------------------------------------------
 * Stepper
 * ------------------------------------------------------------------------ */
export interface StepperProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
}

export const Stepper: React.FC<StepperProps> = ({
  value,
  onChange,
  min = 0,
  max = 99,
  step = 1,
  disabled = false,
}) => (
  <div className="exo-stepper">
    <button
      type="button"
      className="exo-stepper__btn"
      aria-label="减少"
      disabled={disabled || value <= min}
      onClick={() => onChange(Math.max(min, value - step))}
    >
      <MinusIcon size={14} />
    </button>
    <span className="exo-stepper__val">{value}</span>
    <button
      type="button"
      className="exo-stepper__btn"
      aria-label="增加"
      disabled={disabled || value >= max}
      onClick={() => onChange(Math.min(max, value + step))}
    >
      <AddIcon size={14} />
    </button>
  </div>
);

/* --------------------------------------------------------------------------
 * Slider
 * ------------------------------------------------------------------------ */
export interface SliderProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  range?: boolean;
  rangeValue?: [number, number];
  onRangeChange?: (value: [number, number]) => void;
}

export const Slider: React.FC<SliderProps> = ({
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  disabled = false,
  range = false,
  rangeValue,
  onRangeChange,
}) => {
  if (range && rangeValue && onRangeChange) {
    const [start, end] = rangeValue;
    const leftPct = Math.max(0, Math.min(100, ((start - min) / (max - min)) * 100));
    const rightPct = Math.max(0, Math.min(100, ((end - min) / (max - min)) * 100));
    return (
      <div className="exo-slider exo-slider--range">
        <div className="exo-slider__track">
          <div
            className="exo-slider__fill"
            style={{ left: `${leftPct}%`, width: `${Math.max(0, rightPct - leftPct)}%` }}
          />
        </div>
        <input
          type="range"
          className="exo-slider__input exo-slider__input--range"
          min={min}
          max={max}
          step={step}
          value={start}
          disabled={disabled}
          onChange={(e) => {
            const v = Math.min(Number(e.target.value), end - step);
            onRangeChange([v, end]);
          }}
        />
        <input
          type="range"
          className="exo-slider__input exo-slider__input--range"
          min={min}
          max={max}
          step={step}
          value={end}
          disabled={disabled}
          onChange={(e) => {
            const v = Math.max(Number(e.target.value), start + step);
            onRangeChange([start, v]);
          }}
        />
      </div>
    );
  }

  const pct = Math.max(0, Math.min(100, ((value - min) / (max - min)) * 100));
  return (
    <div className="exo-slider">
      <div className="exo-slider__track">
        <div className="exo-slider__fill" style={{ width: `${pct}%` }} />
      </div>
      <input
        type="range"
        className="exo-slider__input"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  );
};

/* --------------------------------------------------------------------------
 * Rate
 * ------------------------------------------------------------------------ */
export interface RateProps {
  value: number;
  onChange?: (value: number) => void;
  count?: number;
  size?: number;
  readOnly?: boolean;
  extra?: React.ReactNode;
}

export const Rate: React.FC<RateProps> = ({
  value,
  onChange,
  count = 5,
  size = 24,
  readOnly = false,
  extra,
}) => (
  <div className="exo-rate-wrap">
    <div className="exo-rate" role="radiogroup" aria-label="评分">
      {Array.from({ length: count }, (_, idx) => {
        const score = idx + 1;
        const active = score <= value;
        return (
          <button
            key={score}
            type="button"
            className={`exo-rate__star ${active ? 'is-active' : ''}`}
            aria-label={`${score} 星`}
            disabled={readOnly}
            onClick={() => onChange?.(score)}
          >
            {active ? (
              <StarIcon size={size} color="var(--exo-color-warning)" />
            ) : (
              <Star2Icon size={size} color="var(--exo-border-strong)" />
            )}
          </button>
        );
      })}
    </div>
    {extra && <span className="exo-rate__extra">{extra}</span>}
  </div>
);
