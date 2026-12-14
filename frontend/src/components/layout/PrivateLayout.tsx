import type { ReactNode } from 'react'
import Logo from './Logo'
import Footer from './Footer'
import Button from '../ui/Button'
import Navigation from './Navigation'
import type { Section } from './Navigation'

// Define the private layout properties.
interface PrivateLayoutProps {
  children: ReactNode
  username: string
  onLogout: () => void
  activeSection: Section
  onNavigate: (section: Section) => void
  isAdministrator?: boolean
}

// Shared layout for authenticated users.
export default function PrivateLayout({
  children,
  username,
  onLogout,
  activeSection,
  onNavigate,
  isAdministrator = false,
}: PrivateLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-canvas">

      {/* Application identity and user session */}
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex min-h-24 max-w-7xl flex-wrap items-center justify-between gap-4 px-6">
          <Logo />

          <div className="flex items-center gap-4">
            <span className="text-sm font-semibold text-ink">
              {username}
            </span>

            <Button
              variant="secondary"
              onClick={onLogout}
            >
              Cerrar sesión
            </Button>
          </div>
        </div>
      </header>

      {/* Administration navigation */}
      <Navigation
        activeSection={activeSection}
        onNavigate={onNavigate}
      isAdministrator={isAdministrator}
      />

      {/* Main page content */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-6 py-8">
        {children}
      </main>

      {/* Shared application footer */}
      <Footer />

    </div>
  )
}