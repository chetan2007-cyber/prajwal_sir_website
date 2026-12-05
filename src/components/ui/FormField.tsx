import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";

interface BaseFieldProps {
  id: string;
  label: string;
  error?: string;
  hint?: string;
}

const INPUT_CLASS =
  "w-full rounded-xl border border-moss/25 bg-mist-bright px-4 py-3 text-sm text-canopy placeholder:text-canopy/50 transition-colors focus:border-moss focus:outline-2 focus:outline-offset-0 focus:outline-moss/40 aria-[invalid=true]:border-red-700";

export function TextField({
  id,
  label,
  error,
  hint,
  className = "",
  ...props
}: BaseFieldProps & InputHTMLAttributes<HTMLInputElement>) {
  const describedBy = [hint ? `${id}-hint` : "", error ? `${id}-error` : ""]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-moss">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy || undefined}
        className={`${INPUT_CLASS} ${className}`}
        {...props}
      />
      {hint ? (
        <p id={`${id}-hint`} className="text-xs text-canopy/75">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-xs font-medium text-red-800">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function TextAreaField({
  id,
  label,
  error,
  hint,
  className = "",
  ...props
}: BaseFieldProps & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const describedBy = [hint ? `${id}-hint` : "", error ? `${id}-error` : ""]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-moss">
        {label}
      </label>
      <textarea
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy || undefined}
        className={`${INPUT_CLASS} min-h-28 resize-y ${className}`}
        {...props}
      />
      {hint ? (
        <p id={`${id}-hint`} className="text-xs text-canopy/75">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-xs font-medium text-red-800">
          {error}
        </p>
      ) : null}
    </div>
  );
}

interface CheckboxFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: React.ReactNode;
  error?: string;
}

export function CheckboxField({
  id,
  label,
  error,
  ...props
}: CheckboxFieldProps) {
  return (
    <div className="space-y-1">
      <label htmlFor={id} className="flex cursor-pointer items-start gap-3">
        <input
          id={id}
          type="checkbox"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className="mt-1 h-4 w-4 shrink-0 rounded border-moss/40 accent-moss"
          {...props}
        />
        <span className="text-sm leading-relaxed text-canopy/90">{label}</span>
      </label>
      {error ? (
        <p id={`${id}-error`} role="alert" className="pl-7 text-xs font-medium text-red-800">
          {error}
        </p>
      ) : null}
    </div>
  );
}
