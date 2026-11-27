import { useEffect, useId, useRef, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TableHTMLAttributes } from 'react';
import { createPortal } from 'react-dom';

function cx(...names: (string | undefined)[]) { return names.filter(Boolean).join(' '); }

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> { label?: ReactNode; }
export function Checkbox({ label, id, className, ...props }: CheckboxProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  return <span className="fn-checkbox-field"><input {...props} id={inputId} type="checkbox" className={cx('fn-checkbox', className)} />{label != null && <label htmlFor={inputId}>{label}</label>}</span>;
}

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> { label?: ReactNode; }
export function Select({ label, id, className, children, ...props }: SelectProps) {
  const generatedId = useId();
  const selectId = id ?? generatedId;
  return <span className="fn-select-field">{label != null && <label htmlFor={selectId}>{label}</label>}<select {...props} id={selectId} className={cx('fn-select', className)}>{children}</select></span>;
}

export interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children?: ReactNode;
  className?: string;
}

const openDialogs: symbol[] = [];
const focusableSelector = 'a[href], area[href], button:not(:disabled), input:not(:disabled):not([type="hidden"]), select:not(:disabled), textarea:not(:disabled), iframe, [contenteditable="true"], [tabindex]:not([tabindex="-1"])';
function focusableElements(container: HTMLElement) {
  return Array.from(container.querySelectorAll<HTMLElement>(focusableSelector)).filter(element => element.tabIndex >= 0 && !element.closest('[inert], [hidden]') && element.getClientRects().length > 0);
}

export function Dialog({ open, onClose, title, children, className }: DialogProps) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;
  useEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current;
    if (!dialog) return;
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const token = Symbol('dialog');
    openDialogs.push(token);
    const isTop = () => openDialogs[openDialogs.length - 1] === token;
    const focusFirst = () => (focusableElements(dialog)[0] ?? dialog).focus();
    focusFirst();
    const onKeyDown = (event: KeyboardEvent) => {
      if (!isTop()) return;
      if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); closeRef.current(); return; }
      if (event.key !== 'Tab') return;
      const items = focusableElements(dialog);
      if (!items.length) { event.preventDefault(); dialog.focus(); return; }
      const index = items.indexOf(document.activeElement as HTMLElement);
      if (event.shiftKey && index <= 0) { event.preventDefault(); items[items.length - 1].focus(); }
      else if (!event.shiftKey && (index === -1 || index === items.length - 1)) { event.preventDefault(); items[0].focus(); }
    };
    const onFocus = (event: FocusEvent) => { if (isTop() && !dialog.contains(event.target as Node)) focusFirst(); };
    document.addEventListener('keydown', onKeyDown, true);
    document.addEventListener('focusin', onFocus, true);
    return () => {
      document.removeEventListener('keydown', onKeyDown, true);
      document.removeEventListener('focusin', onFocus, true);
      const index = openDialogs.indexOf(token);
      const wasTop = isTop();
      if (index !== -1) openDialogs.splice(index, 1);
      if (wasTop && previous?.isConnected) previous.focus();
    };
  }, [open]);
  if (!open || typeof document === 'undefined') return null;
  return createPortal(<div className="fn-dialog-overlay" onMouseDown={event => { if (event.target === event.currentTarget && openDialogs[openDialogs.length - 1] && dialogRef.current) closeRef.current(); }}><div ref={dialogRef} className={cx('fn-dialog', className)} role="dialog" aria-modal="true" aria-labelledby={titleId} tabIndex={-1}><h2 id={titleId} className="fn-dialog__title">{title}</h2>{children}</div></div>, document.body);
}

export interface TableColumn<T> { key: string; header: ReactNode; render: (row: T, index: number) => ReactNode; }
export interface TableProps<T> extends Omit<TableHTMLAttributes<HTMLTableElement>, 'children'> {
  columns: readonly TableColumn<T>[];
  rows: readonly T[];
  getRowKey: (row: T, index: number) => string | number;
  emptyContent?: ReactNode;
}
export function Table<T>({ columns, rows, getRowKey, emptyContent = '暂无数据', className, ...props }: TableProps<T>) {
  return <table {...props} className={cx('fn-table', className)}><thead><tr>{columns.map(column => <th key={column.key} scope="col">{column.header}</th>)}</tr></thead><tbody>{rows.length ? rows.map((row, index) => <tr key={getRowKey(row, index)}>{columns.map(column => <td key={column.key}>{column.render(row, index)}</td>)}</tr>) : <tr><td className="fn-table__empty" colSpan={Math.max(columns.length, 1)}>{emptyContent}</td></tr>}</tbody></table>;
}
