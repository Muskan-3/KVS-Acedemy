import { cn } from "@/lib/cn";
import { Icon } from "../ui/Icon";

const control = (error?: string) =>
  cn(
    "block w-full rounded-xl border bg-navy-950/70 px-4 py-3 text-base text-white placeholder:text-slate-500 transition-colors focus:outline-none focus-visible:outline-none focus:ring-2",
    error
      ? "border-red-400 focus:border-red-300 focus:ring-red-400/40"
      : "border-white/15 hover:border-white/30 focus:border-saffron-400 focus:ring-saffron-400/30",
  );

type Base = {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
};

function describedBy(id: string, hint?: string, error?: string) {
  return [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
}

function Label({ id, label, required }: { id: string; label: string; required?: boolean }) {
  return (
    <label htmlFor={id} className="mb-2 block font-medium text-white">
      {label}
      {required ? (
        <span className="ml-1 text-saffron-400" aria-hidden="true">
          *
        </span>
      ) : (
        <span className="ml-2 text-sm font-normal text-slate-400">(optional)</span>
      )}
    </label>
  );
}

function HintAndError({ id, hint, error }: { id: string; hint?: string; error?: string }) {
  return (
    <>
      {hint && (
        <p id={`${id}-hint`} className="mt-2 text-sm text-slate-400">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-2 flex items-start gap-1.5 text-sm font-medium text-red-300">
          <Icon name="alert" className="mt-px size-4 shrink-0" />
          {error}
        </p>
      )}
    </>
  );
}

export function TextField({
  id,
  label,
  error,
  hint,
  required,
  value,
  onChange,
  onBlur,
  type = "text",
  autoComplete,
  inputMode,
  maxLength,
}: Base & {
  value: string;
  onChange: (value: string) => void;
  onBlur: () => void;
  type?: "text" | "tel" | "email" | "date";
  autoComplete?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  maxLength?: number;
}) {
  return (
    <div>
      <Label id={id} label={label} required={required} />
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        autoComplete={autoComplete}
        inputMode={inputMode}
        maxLength={maxLength}
        aria-required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={cn(control(error), type === "date" && "[color-scheme:dark]")}
      />
      <HintAndError id={id} hint={hint} error={error} />
    </div>
  );
}

export function TextAreaField({
  id,
  label,
  error,
  hint,
  required,
  value,
  onChange,
  onBlur,
  maxLength,
  rows = 4,
}: Base & {
  value: string;
  onChange: (value: string) => void;
  onBlur: () => void;
  maxLength: number;
  rows?: number;
}) {
  return (
    <div>
      <Label id={id} label={label} required={required} />
      <textarea
        id={id}
        name={id}
        rows={rows}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        aria-required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={cn(control(error), "resize-y")}
      />
      <div className="flex justify-between gap-4">
        <div className="min-w-0">
          <HintAndError id={id} hint={hint} error={error} />
        </div>
        <p className={cn("mt-2 shrink-0 text-sm", value.length > maxLength ? "text-red-300" : "text-slate-500")}>
          {value.length}/{maxLength}
        </p>
      </div>
    </div>
  );
}

export function SelectField({
  id,
  label,
  error,
  hint,
  required,
  value,
  onChange,
  onBlur,
  options,
  placeholder = "Choose an option",
}: Base & {
  value: string;
  onChange: (value: string) => void;
  onBlur: () => void;
  options: ReadonlyArray<{ value: string; label: string }>;
  placeholder?: string;
}) {
  return (
    <div>
      <Label id={id} label={label} required={required} />
      <div className="relative">
        <select
          id={id}
          name={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          aria-required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(id, hint, error)}
          className={cn(control(error), "appearance-none pr-11 [&>option]:bg-navy-900", !value && "text-slate-400")}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <Icon
          name="chevronDown"
          className="pointer-events-none absolute right-4 top-1/2 size-5 -translate-y-1/2 text-slate-400"
        />
      </div>
      <HintAndError id={id} hint={hint} error={error} />
    </div>
  );
}

export function RadioGroupField({
  id,
  label,
  error,
  hint,
  required,
  value,
  onChange,
  onBlur,
  options,
}: Base & {
  value: string;
  onChange: (value: string) => void;
  onBlur: () => void;
  options: ReadonlyArray<{ value: string; label: string }>;
}) {
  return (
    <fieldset aria-describedby={describedBy(id, hint, error)} aria-required={required}>
      <legend className="mb-2 font-medium text-white">
        {label}
        {required && (
          <span className="ml-1 text-saffron-400" aria-hidden="true">
            *
          </span>
        )}
      </legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o, i) => (
          <label
            key={o.value}
            className={cn(
              "flex min-h-12 cursor-pointer items-center gap-2 rounded-xl border px-4 py-2 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-saffron-400",
              value === o.value
                ? "border-saffron-400 bg-saffron-500/15 text-white"
                : error
                  ? "border-red-400 text-slate-200"
                  : "border-white/15 text-slate-200 hover:border-white/30",
            )}
          >
            <input
              id={i === 0 ? id : `${id}-${o.value}`}
              type="radio"
              name={id}
              value={o.value}
              checked={value === o.value}
              onChange={() => onChange(o.value)}
              onBlur={onBlur}
              className="size-4 accent-saffron-500"
            />
            {o.label}
          </label>
        ))}
      </div>
      <HintAndError id={id} hint={hint} error={error} />
    </fieldset>
  );
}

export function CheckboxField({
  id,
  error,
  checked,
  onChange,
  onBlur,
  children,
}: {
  id: string;
  error?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  onBlur: () => void;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className={cn(
          "flex cursor-pointer items-start gap-3 rounded-xl border p-4",
          error ? "border-red-400" : "border-white/15",
        )}
      >
        <input
          id={id}
          name={id}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          onBlur={onBlur}
          aria-required="true"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className="mt-1 size-5 shrink-0 accent-saffron-500"
        />
        <span className="leading-relaxed text-slate-200">
          {children}
          <span className="ml-1 text-saffron-400" aria-hidden="true">
            *
          </span>
        </span>
      </label>
      <HintAndError id={id} error={error} />
    </div>
  );
}

/** Hidden from people and screen readers; bots that fill in every field give themselves away. */
export function SpamTrap({ inputRef }: { inputRef: React.RefObject<HTMLInputElement | null> }) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
      <label>
        Leave this field empty
        <input ref={inputRef} type="text" name="leave_empty" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

/** Lists every error after a failed submit; each item moves focus to its field. */
export function ErrorSummary({
  errors,
  idPrefix,
  labels,
  summaryRef,
}: {
  errors: Array<[string, string]>;
  idPrefix: string;
  labels: Record<string, string>;
  summaryRef: React.RefObject<HTMLDivElement | null>;
}) {
  if (errors.length === 0) return null;
  return (
    <div
      ref={summaryRef}
      tabIndex={-1}
      role="alert"
      className="rounded-xl border border-red-400/60 bg-red-500/10 p-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400 sm:p-5"
    >
      <p className="flex items-center gap-2 font-semibold text-white">
        <Icon name="alert" className="size-5 text-red-300" />
        Please fix {errors.length === 1 ? "1 problem" : `${errors.length} problems`} before submitting:
      </p>
      <ul className="mt-3 list-disc space-y-1 pl-6 text-red-200">
        {errors.map(([field, message]) => (
          <li key={field}>
            <a
              href={`#${idPrefix}${field}`}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(`${idPrefix}${field}`)?.focus();
              }}
              className="block py-1 underline underline-offset-2 hover:text-white"
            >
              {labels[field] ?? field}: {message}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
