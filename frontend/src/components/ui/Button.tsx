import type { ButtonHTMLAttributes } from 'react'

// Extend the native HTML button attributes to support
// properties such as onClick, disabled and type.
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  // Define the available button variants.
  variant?: 'primary' | 'secondary'
}

// Reusable button component based on the PRISMA design system.
export function Button({
  children,
  variant = 'primary',
  type = 'button',
  className = '',
  ...props
}: ButtonProps) {
  // Common Tailwind styles shared by all button variants.
  // Includes size, spacing, typography and accessibility states.
  const baseStyles =
    'inline-flex min-h-11 items-center justify-center rounded-control px-5 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'

  // Define the visual styles for each button variant.
  const variants = {
    // Primary button for main actions.
    primary: 'bg-primary text-white hover:bg-primary/90',

    // Secondary button for alternative actions.
    secondary: 'border border-primary bg-white text-primary hover:bg-canvas',
  }

  // Render the button with its common styles, selected variant
  // and any additional custom classes or HTML attributes.
  return (
    <button
      type={type}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
// Maintain compatibility with existing default imports.
export default Button