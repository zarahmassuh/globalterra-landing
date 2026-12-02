import type { ReactNode } from 'react';

interface FormFieldProps {
  readonly id: string;
  readonly label: string;
  readonly errorMessage?: string;
  readonly helperText?: string;
  readonly children: ReactNode;
}

export function FormField({
  id,
  label,
  errorMessage,
  helperText,
  children,
}: FormFieldProps) {
  const errorId = `${id}-error`;
  const helperId = `${id}-helper`;

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-brand-graphite">
        {label}
      </label>

      <div className="mt-1.5">{children}</div>

      {helperText && !errorMessage && (
        <p id={helperId} className="mt-1.5 text-xs text-brand-steel">
          {helperText}
        </p>
      )}

      {errorMessage && (
        <p id={errorId} role="alert" className="mt-1.5 text-xs font-medium text-mondelez-crimson">
          {errorMessage}
        </p>
      )}
    </div>
  );
}
