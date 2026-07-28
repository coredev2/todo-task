import { type InputHTMLAttributes, forwardRef } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, id, ...rest }, ref) => (
    <div className="mb-5">
      <label
        htmlFor={id}
        className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted mb-1.5"
      >
        {label}
      </label>
      <input
        id={id}
        ref={ref}
        className={`w-full px-3 py-2.5 bg-paper border-b-2 font-body text-ink placeholder:text-ink-muted/50 focus:outline-none transition-colors ${
          error ? 'border-priority-high' : 'border-hairline focus:border-accent'
        }`}
        {...rest}
      />
      {error && <p className="mt-1 font-mono text-xs text-priority-high">{error}</p>}
    </div>
  )
);

Input.displayName = 'Input';
export default Input;