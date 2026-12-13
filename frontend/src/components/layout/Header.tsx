import Logo from './Logo'

// Public header displayed on authentication pages.
export default function Header() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex min-h-24 max-w-7xl items-center justify-between gap-4 px-6">

        {/* PRISMA application logo */}
        <Logo />

        {/* Educational institution logo */}
        <img
          src="/images/felo-monzon-logo.png"
          alt="CIFP Felo Monzón Grau-Bassas"
          className="h-16 w-auto object-contain"
        />

      </div>
    </header>
  )
}