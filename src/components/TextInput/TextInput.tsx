import { forwardRef, useId } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";
import "./TextInput.css";

export interface TextInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  invalid?: boolean;
  helperText?: string;
  label?: string;
  icon?: ReactNode;
  children?: ReactNode;
}

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(function TextInput(
  { invalid = false, helperText, label, icon, className, children, id: idProp, "aria-describedby": describedBy, ...rest },
  ref,
) {
  const autoId = useId();
  const id = idProp ?? autoId;
  const helpId = `${id}-help`;
  const classes = ["ds-textinput", invalid && "ds-textinput--invalid", className].filter(Boolean).join(" ");
  const described = [describedBy, helperText ? helpId : null].filter(Boolean).join(" ") || undefined;

  return (
    <div className={classes} data-testid="ds-textinput">
      {label ? (
        <label className="ds-textinput__label" htmlFor={id}>
          {label}
        </label>
      ) : null}
      <div className="ds-textinput__field-wrapper">
        <input
          ref={ref}
          id={id}
          className="ds-textinput__field"
          aria-invalid={invalid || undefined}
          aria-describedby={described}
          {...rest}
        />
        {icon && <span className="ds-textinput__icon">{icon}</span>}
      </div>
      {helperText ? (
        <span id={helpId} className={`ds-textinput__help${invalid ? " ds-textinput__help--invalid" : ""}`}>
          {invalid && (
            <svg className="ds-textinput__error-icon" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M8 1C4.13 1 1 4.13 1 8s3.13 7 7 7 7-3.13 7-7-3.13-7-7-7zm0 10.5c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm1-4.5c0 .55-.45 1-1 1s-1-.45-1-1v-3c0-.55.45-1 1-1s1 .45 1 1v3z" fill="currentColor"/>
            </svg>
          )}
          {helperText}
        </span>
      ) : null}
      {children}
    </div>
  );
});
