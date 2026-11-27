import { useId, useState, type ButtonHTMLAttributes, type HTMLAttributes, type InputHTMLAttributes, type ReactNode } from 'react';

function cx(...names: (string | false | undefined)[]) { return names.filter(Boolean).join(' '); }

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> { variant?: 'primary' | 'secondary' | 'ghost' | 'danger'; size?: 'small' | 'medium' | 'large'; }
export function Button({ variant = 'secondary', size = 'medium', className, type = 'button', ...props }: ButtonProps) {
  return <button type={type} className={cx('fn-button', `fn-button--${variant}`, `fn-button--${size}`, className)} {...props} />;
}

export interface CardProps extends HTMLAttributes<HTMLDivElement> { title?: string; description?: string; extra?: ReactNode; }
export function Card({ title, description, extra, children, className, ...props }: CardProps) {
  return <div className={cx('fn-card', className)} {...props}>{(title || description || extra) && <div className="fn-card__header"><div>{title && <h3>{title}</h3>}{description && <p>{description}</p>}</div>{extra}</div>}{children}</div>;
}

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> { label?: string; hint?: string; error?: string; }
export function Input({ label, hint, error, id, className, ...props }: InputProps) {
  const generatedId = useId(); const inputId = id || generatedId; const message = error || hint;
  return <div className="fn-field">{label && <label htmlFor={inputId}>{label}</label>}<input id={inputId} className={cx('fn-input', !!error && 'fn-input--error', className)} aria-invalid={error ? true : undefined} aria-describedby={message ? `${inputId}-message` : undefined} {...props} />{message && <span id={`${inputId}-message`} className={cx('fn-field__hint', !!error && 'fn-field__hint--error')}>{message}</span>}</div>;
}

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> { tone?: 'neutral' | 'success' | 'warning' | 'danger' | 'info'; dot?: boolean; }
export function Badge({ tone = 'neutral', dot = false, className, children, ...props }: BadgeProps) {
  return <span className={cx('fn-badge', `fn-badge--${tone}`, className)} {...props}>{dot && <span className="fn-badge__dot" aria-hidden="true" />}{children}</span>;
}

export interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> { label?: string; }
export function Switch({ label, className, ...props }: SwitchProps) {
  return <label className={cx('fn-switch', className)}><input type="checkbox" role="switch" {...props} /><span className="fn-switch__track" aria-hidden="true"><span /></span>{label && <span>{label}</span>}</label>;
}

export interface ProgressProps extends HTMLAttributes<HTMLDivElement> { value: number; max?: number; showValue?: boolean; }
export function Progress({ value, max = 100, showValue = false, className, ...props }: ProgressProps) {
  const safeMax = Number.isFinite(max) && max > 0 ? max : 100; const safeValue = Number.isFinite(value) ? Math.max(0, Math.min(value, safeMax)) : 0; const percent = Math.round(safeValue / safeMax * 100);
  return <div className={cx('fn-progress', className)} {...props}><div className="fn-progress__track" role="progressbar" aria-valuemin={0} aria-valuemax={safeMax} aria-valuenow={safeValue}><span style={{ width: `${percent}%` }} /></div>{showValue && <span className="fn-progress__value">{percent}%</span>}</div>;
}

export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> { src?: string; alt?: string; size?: 'small' | 'medium' | 'large'; }
export function Avatar({ src, alt = '', size = 'medium', children, className, ...props }: AvatarProps) {
  return <span className={cx('fn-avatar', `fn-avatar--${size}`, className)} {...props}>{src ? <img src={src} alt={alt} /> : children}</span>;
}

export interface TabItem { key: string; label: ReactNode; content: ReactNode; disabled?: boolean; }
export interface TabsProps { items: TabItem[]; defaultValue?: string; value?: string; onChange?: (value: string) => void; className?: string; }
export function Tabs({ items, defaultValue, value, onChange, className }: TabsProps) {
  const id = useId(); const [internal, setInternal] = useState(defaultValue ?? items.find(item => !item.disabled)?.key ?? ''); const selected = value ?? internal;
  const select = (key: string) => { if (value === undefined) setInternal(key); onChange?.(key); };
  const enabled = items.filter(item => !item.disabled);
  return <div className={cx('fn-tabs', className)}><div className="fn-tabs__list" role="tablist" onKeyDown={event => { if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key) || !enabled.length) return; event.preventDefault(); const index = enabled.findIndex(item => item.key === selected); const next = event.key === 'Home' ? 0 : event.key === 'End' ? enabled.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : -1) + enabled.length) % enabled.length; select(enabled[next].key); (event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]:not(:disabled)')[next])?.focus(); }}>{items.map((item, index) => <button key={item.key} id={`${id}-tab-${index}`} type="button" role="tab" aria-selected={selected === item.key} aria-controls={`${id}-panel-${index}`} tabIndex={selected === item.key ? 0 : -1} disabled={item.disabled} onClick={() => select(item.key)}>{item.label}</button>)}</div>{items.map((item, index) => <div key={item.key} role="tabpanel" id={`${id}-panel-${index}`} aria-labelledby={`${id}-tab-${index}`} hidden={selected !== item.key}>{item.content}</div>)}</div>;
}
