import { useId } from 'react'
import type { InputHTMLAttributes } from 'react'

// Extend native HTML input attributes.
interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: string
}

// Reusable input component for application forms.
export function Input({
  label,
  error,
  id,
  required,
  className = '',
  ...props
}: InputProps) {
  // Generate a unique ID to associate the label with the input.
  const generatedId = useId()
  const inputId = id ?? generatedId
  const errorId = `${inputId}-error`

  // Define common Tailwind styles.
  const baseStyles =
    'min-h-11 w-full rounded-control border bg-white px-3 text-sm text-ink outline-none transition-colors placeholder:text-gray-500 disabled:cursor-not-allowed disabled:opacity-50'

  // Change the border color when a validation error exists.
  const stateStyles = error
    ? 'border-red-600 focus:ring-1 focus:ring-red-600'
    : 'border-gray-300 focus:border-primary focus:ring-1 focus:ring-primary'

  return (
    <div className="flex flex-col gap-2">
      {/* Display the field label and required indicator. */}
      <label
        htmlFor={inputId}
        className="text-sm font-semibold text-ink"
      >
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>

      {/* Render the input with its native HTML attributes. */}
      <input
        {...props}
        id={inputId}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : props['aria-describedby']}
        className={`${baseStyles} ${stateStyles} ${className}`}
      />

      {/* Display the validation error when necessary. */}
      {error && (
        <p id={errorId} className="text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  )
}