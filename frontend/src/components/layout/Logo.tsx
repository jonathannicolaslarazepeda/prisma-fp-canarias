interface LogoProps {
  className?: string
}

// Reusable application logo.
export default function Logo({
  className = '',
}: LogoProps) {
  return (
    <img
      src="/images/prisma-logo.png"
      alt="PRISMA FP Canarias"
      className={`h-18 w-auto object-contain ${className}`}
    />
  )
}