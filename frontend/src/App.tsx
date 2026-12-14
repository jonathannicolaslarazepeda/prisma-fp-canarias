import { useEffect, useState } from 'react'
import { useAuth } from './features/auth/hooks/useAuth'
import LoginPage from './features/auth/pages/LoginPage'
import ActivateAccountPage from './features/auth/pages/ActivateAccountPage'
import PrivateLayout from './components/layout/PrivateLayout'
import PageHeader from './components/layout/PageHeader'
import { navigationItems } from './components/layout/Navigation'
import type { Section } from './components/layout/Navigation'
import AdministrationPage from './features/educational-administration/pages/AdministrationPage'
import AdminUsersPage from './features/administration/pages/AdminUsersPage'
import { apiFetch } from './services/api'

function App() {
  const { session, login, logout } = useAuth()
  const [activeSection, setActiveSection] = useState<Section>('educational-centers')
  const [isAdministrator, setIsAdministrator] = useState(false)
  const [checkingRole, setCheckingRole] = useState(false)

  useEffect(() => {
    if (!session) { setIsAdministrator(false); return }
    let mounted = true
    setCheckingRole(true)
    apiFetch<{ isAdministrator: boolean }>('/auth/me')
      .then(profile => { if (mounted) setIsAdministrator(profile.isAdministrator) })
      .catch(() => { if (mounted) setIsAdministrator(false) })
      .finally(() => { if (mounted) setCheckingRole(false) })
    return () => { mounted = false }
  }, [session])

  if (window.location.pathname === '/activar-cuenta') return <ActivateAccountPage />
  if (!session) return <LoginPage onLogin={login} />

  const handleLogout = () => { setActiveSection('educational-centers'); logout() }
  const renderSection = () => {
    switch (activeSection) {
      case 'educational-centers': return <AdministrationPage />
      case 'administrator': return isAdministrator
        ? <AdminUsersPage />
        : <PageHeader title="Acceso restringido" description="No tienes permisos para administrar cuentas." />
      default: return <PageHeader title={navigationItems.find(item => item.id === activeSection)?.label ?? 'Inicio'} />
    }
  }
  return <PrivateLayout username={session.username} onLogout={handleLogout} activeSection={activeSection}
    onNavigate={setActiveSection} isAdministrator={isAdministrator}>
    {checkingRole ? <p className="text-sm text-gray-500">Comprobando permisos...</p> : renderSection()}
  </PrivateLayout>
}
export default App
