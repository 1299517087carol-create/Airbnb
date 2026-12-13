import { forwardRef, useEffect, useId, useRef, useState } from "react";
import type { HTMLAttributes, KeyboardEvent, ReactNode } from "react";
import "./Dropdown.css";
import { useText } from "../../lib/i18n";

export type DropdownVariant = "select" | "menu";

export interface DropdownOption {
  value: string;
  label: string;
  disabled?: boolean;
  icon?: ReactNode;
  bold?: boolean;
}

export interface DropdownProps extends Omit<HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  variant?: DropdownVariant;
  disabled?: boolean;
  loading?: boolean;
  label?: string;
  icon?: ReactNode;
  items?: DropdownOption[];
  value?: string;
  defaultValue?: string;
  placeholder?: string;
  onValueChange?: (value: string) => void;
  children?: ReactNode;
}

/**
 * A dropdown for selecting one option or a navigation menu.
 * Figma 233:1865 (select) + 237:2184 (menu).
 */
export const Dropdown = forwardRef<HTMLDivElement, DropdownProps>(function Dropdown(
  { variant = "select", disabled = false, loading = false, label, icon, items = [], value, defaultValue, placeholder: placeholderProp, onValueChange, className, children, ...rest },
  ref,
) {
  const t = useText();
  const placeholder = placeholderProp ?? t.selectPlaceholder;
  const base = useId();
  const [open, setOpen] = useState(false);
  const [inner, setInner] = useState(defaultValue ?? "");
  const [activeIndex, setActiveIndex] = useState(-1);
  const root = useRef<HTMLDivElement | null>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);

  const selected = value ?? inner;
  const usable = items.map((_, i) => i).filter((i) => !items[i]?.disabled);
  const current = items.find((o) => o.value === selected);

  const choose = (index: number) => {
    const option = items[index];
    if (!option || option.disabled) return;
    if (value === undefined) setInner(option.value);
    onValueChange?.(option.value);
    setOpen(false);
    trigger.current?.focus();
  };

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e: MouseEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  const move = (delta: number) => {
    if (!usable.length) return;
    const at = usable.indexOf(activeIndex);
    const next = at === -1 ? usable[0] : usable[(at + delta + usable.length) % usable.length];
    if (next !== undefined) setActiveIndex(next);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (disabled || loading) return;
    if (!open && (e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      setOpen(true);
      const start = items.findIndex((o) => o.value === selected);
      setActiveIndex(start >= 0 ? start : (usable[0] ?? -1));
      return;
    }
    if (!open) return;
    if (e.key === "ArrowDown") { e.preventDefault(); move(1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); move(-1); }
    else if (e.key === "Home") { e.preventDefault(); setActiveIndex(usable[0] ?? -1); }
    else if (e.key === "End") { e.preventDefault(); setActiveIndex(usable[usable.length - 1] ?? -1); }
    else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choose(activeIndex); }
    else if (e.key === "Escape") { e.preventDefault(); setOpen(false); }
    else if (e.key === "Tab") setOpen(false);
  };

  const classes = ["ds-dropdown", `ds-dropdown--${variant}`, className].filter(Boolean).join(" ");
  const listId = `${base}-list`;
  const labelId = `${base}-label`;

  // Menu variant (navigation/profile menu) — Figma 237:2184
  if (variant === "menu") {
    return (
      <div ref={ref} className={classes} data-testid="ds-dropdown" {...rest}>
        <div ref={root} className="ds-dropdown__field">
          {children}
          <ul id={listId} role="menu" className="ds-dropdown__list ds-dropdown__list--menu" hidden={!open}>
            {items.map((option, i) => (
              <li
                key={option.value}
                id={`${base}-o-${i}`}
                role="menuitem"
                className={`ds-dropdown__option ds-dropdown__option--menu${option.bold ? " ds-dropdown__option--bold" : ""}`}
                aria-disabled={option.disabled || undefined}
                data-active={i === activeIndex || undefined}
                onMouseDown={(e) => { e.preventDefault(); choose(i); }}
                onMouseEnter={() => setActiveIndex(i)}
              >
                {option.label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  }

  // Select variant (form dropdown) — Figma 233:1865 + 233:1943
  return (
    <div ref={ref} className={classes} data-testid="ds-dropdown" aria-disabled={disabled || undefined} {...rest}>
      <div ref={root} className="ds-dropdown__field">
        <button
          type="button"
          ref={trigger}
          className={`ds-dropdown__trigger${loading ? " ds-dropdown__trigger--loading" : ""}${icon ? " ds-dropdown__trigger--icon" : ""}`}
          role="combobox"
          aria-expanded={open}
          aria-haspopup="listbox"
          aria-controls={listId}
          aria-labelledby={label ? labelId : undefined}
          aria-activedescendant={open && activeIndex >= 0 ? `${base}-o-${activeIndex}` : undefined}
          aria-busy={loading || undefined}
          disabled={disabled || loading}
          onClick={() => setOpen((v) => !v)}
          onKeyDown={onKeyDown}
        >
          {loading ? (
            <span className="ds-dropdown__loading-dots">
              <svg width="36" height="8" viewBox="0 0 36 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="4" cy="4" r="4" fill="white"/>
                <circle cx="18" cy="4" r="4" fill="#B0B0B0"/>
                <circle cx="32" cy="4" r="4" fill="#222222"/>
              </svg>
            </span>
          ) : (
            <>
              {icon && <span className="ds-dropdown__icon">{icon}</span>}
              <span className="ds-dropdown__text-area">
                {label && <span id={labelId} className="ds-dropdown__label">{label}</span>}
                <span className={current ? "ds-dropdown__value" : "ds-dropdown__placeholder"}>
                  {current?.label ?? placeholder}
                </span>
              </span>
              <svg className="ds-dropdown__chevron" viewBox="0 0 16 16" width="16" height="16" aria-hidden focusable="false">
                <path d="M2.66667 6L8 11.3333L13.3333 6" stroke="currentColor" strokeWidth="1.77778" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </>
          )}
        </button>

        <ul id={listId} role="listbox" className="ds-dropdown__list" aria-labelledby={label ? labelId : undefined} hidden={!open}>
          {items.map((option, i) => {
            const isSelected = option.value === selected;
            return (
              <li
                key={option.value}
                id={`${base}-o-${i}`}
                role="option"
                className={`ds-dropdown__option${isSelected ? " ds-dropdown__option--selected" : ""}`}
                aria-selected={isSelected}
                aria-disabled={option.disabled || undefined}
                data-active={i === activeIndex || undefined}
                onMouseDown={(e) => { e.preventDefault(); choose(i); }}
                onMouseEnter={() => setActiveIndex(i)}
              >
                {option.icon && <span className="ds-dropdown__option-icon">{option.icon}</span>}
                <span className="ds-dropdown__option-label">{option.label}</span>
                {isSelected && (
                  <svg className="ds-dropdown__option-check" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9 16.2L5.5 12.7C5.11 12.31 4.49 12.31 4.1 12.7C3.71 13.09 3.71 13.71 4.1 14.1L8.29 18.29C8.68 18.68 9.31 18.68 9.7 18.29L20.3 7.7C20.69 7.31 20.69 6.69 20.3 6.3C19.91 5.91 19.29 5.91 18.9 6.3L9 16.2Z" fill="#5E5E5E"/>
                  </svg>
                )}
              </li>
            );
          })}
        </ul>
      </div>
      {children}
    </div>
  );
});
