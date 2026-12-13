import { useId } from 'react'
import type { SelectHTMLAttributes } from 'react'

// Define the structure of a selectable option.
interface SelectOption {
  value: string | number
  label: string
}

// Extend native HTML select attributes.
interface SelectProps
  extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string
  options: SelectOption[]
  placeholder?: string
}

// Reusable select component for application forms.
export default function Select({
  label,
  options,
  placeholder = 'Selecciona una opción',
  id,
  required,
  className = '',
  ...props
}: SelectProps) {
  // Generate a unique identifier for the field.
  const generatedId = useId()
  const selectId = id ?? generatedId

  return (
    <div className="flex flex-col gap-2">

      {/* Field label and required indicator */}
      <label
        htmlFor={selectId}
        className="text-sm font-semibold text-ink"
      >
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>

      {/* Native select element */}
      <select
        {...props}
        id={selectId}
        required={required}
        className={`min-h-11 w-full rounded-control border border-gray-300 bg-white px-3 text-sm text-ink focus:border-primary focus:ring-1 focus:ring-primary ${className}`}
      >
        {/* Default empty option */}
        <option value="">
          {placeholder}
        </option>

        {/* Render available options dynamically */}
        {options.map((option) => (
          <option
            key={option.value}
            value={option.value}
          >
            {option.label}
          </option>
        ))}
      </select>

    </div>
  )
}