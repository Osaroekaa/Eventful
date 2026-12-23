import type { ComponentProps, Ref } from 'react';

type Props = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  autoComplete?: string;
  inputMode?: ComponentProps<'input'>['inputMode'];
  placeholder?: string;
  prefix?: string;
  inputRef?: Ref<HTMLInputElement>;
};

// Render a labelled text field with optional prefix, accessible errors, and a forwarded input ref.
export function Field({ id, label, value, onChange, error, type = 'text', autoComplete, inputMode, placeholder, prefix, inputRef }: Props) {
  const errorId = `${id}-error`;

  return (
    <div>
      {/* Associate the visible label and any error message with the input below. */}
      <label htmlFor={id} className="mb-1 block text-sm font-medium">{label}</label>
      <div className="relative">
        {prefix && <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-base text-[#14213D]">{prefix}</span>}
        <input
          id={id}
          ref={inputRef}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete={autoComplete}
          inputMode={inputMode}
          placeholder={placeholder}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={`h-12 w-full rounded-lg border bg-white ${prefix ? 'pl-16 pr-3' : 'px-3'} text-base text-[#14213D] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-orange-700 ${error ? 'border-red-700' : 'border-slate-400'}`}
        />
      </div>
      {error && <p id={errorId} className="mt-1 text-sm text-red-700">{error}</p>}
    </div>
  );
}