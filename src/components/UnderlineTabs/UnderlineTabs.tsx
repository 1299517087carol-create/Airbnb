import { forwardRef, useId, useRef, useState } from "react";
import type { HTMLAttributes, KeyboardEvent, ReactNode } from "react";
import "./UnderlineTabs.css";
import { useText } from "../../lib/i18n";

export interface UnderlineTabItem {
  id: string;
  label: string;
  icon?: ReactNode;
  content: ReactNode;
  disabled?: boolean;
}

export interface UnderlineTabsProps extends HTMLAttributes<HTMLDivElement> {
  items: UnderlineTabItem[];
  defaultTab?: string;
  /** Called with the tab's id when the selected tab changes. */
  onTabChange?: (id: string) => void;
  /** Figma: Line - Controls whether the underline indicator is shown */
  showLine?: boolean;
  label?: string;
  children?: ReactNode;
}

/**
 * A tab navigation component with an underline indicator.
 *
 * Follows the WAI-ARIA tabs pattern and uses a roving tabindex for keyboard navigation.
 * Arrow keys (←→) navigate between tabs, Home/End keys jump to first/last tab.
 */
export const UnderlineTabs = forwardRef<HTMLDivElement, UnderlineTabsProps>(function UnderlineTabs(
  { items = [], defaultTab, onTabChange, showLine = true, label: labelProp, className, children, ...rest },
  ref,
) {
  const t = useText();
  const label = labelProp ?? t.tabs;
  const base = useId();
  const first = items.find((t) => !t.disabled)?.id ?? "";
  const [active, setActive] = useState(defaultTab ?? first);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (id: string) => {
    setActive(id);
    onTabChange?.(id);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const usable = items.map((_, i) => i).filter((i) => !items[i]?.disabled);
    if (!usable.length) return;
    const at = usable.indexOf(index);
    let target: number | undefined;
    
    if (e.key === "ArrowRight") target = usable[(at + 1) % usable.length];
    else if (e.key === "ArrowLeft") target = usable[(at - 1 + usable.length) % usable.length];
    else if (e.key === "Home") target = usable[0];
    else if (e.key === "End") target = usable[usable.length - 1];
    
    if (target === undefined) return;
    e.preventDefault();
    const item = items[target];
    if (!item) return;
    select(item.id);
    tabs.current[target]?.focus();
  };

  const classes = ["ds-underline-tabs", showLine && "ds-underline-tabs--with-line", className]
    .filter(Boolean)
    .join(" ");

  return (
    <div ref={ref} className={classes} data-testid="ds-underline-tabs" {...rest}>
      <div role="tablist" aria-label={label} className="ds-underline-tabs__list">
        {items.map((item, i) => {
          const selected = item.id === active;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`${base}-t-${item.id}`}
              ref={(node) => {
                tabs.current[i] = node;
              }}
              className="ds-underline-tabs__tab"
              aria-selected={selected}
              aria-controls={`${base}-p-${item.id}`}
              tabIndex={selected ? 0 : -1}
              disabled={item.disabled}
              onClick={() => select(item.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
            >
              {item.icon && <span className="ds-underline-tabs__icon">{item.icon}</span>}
              <span className="ds-underline-tabs__label">{item.label}</span>
              {showLine && <span className="ds-underline-tabs__line" />}
            </button>
          );
        })}
      </div>

      {items.map((item) => (
        <div
          key={item.id}
          role="tabpanel"
          id={`${base}-p-${item.id}`}
          aria-labelledby={`${base}-t-${item.id}`}
          className="ds-underline-tabs__panel"
          hidden={item.id !== active}
          tabIndex={0}
        >
          {item.content}
        </div>
      ))}
      {children}
    </div>
  );
});
