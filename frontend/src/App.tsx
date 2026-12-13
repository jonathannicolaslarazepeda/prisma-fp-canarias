import { useState } from 'react'

import { useAuth } from './features/auth/hooks/useAuth'
import LoginPage from './features/auth/pages/LoginPage'

import PrivateLayout from './components/layout/PrivateLayout'
import PageHeader from './components/layout/PageHeader'

import { navigationItems } from './components/layout/Navigation'
import type { Section } from './components/layout/Navigation'

import AdministrationPage from './features/educational-administration/pages/AdministrationPage'

// Main application entry point.
function App() {

    const { session, login, logout } = useAuth()

    const [activeSection, setActiveSection] =
        useState<Section>('educational-centers')

    // Display the login page when no valid session exists.
    if (!session) {
        return <LoginPage onLogin={login} />
    }

    // Reset navigation when the user logs out.
    const handleLogout = () => {
        setActiveSection('educational-centers')
        logout()
    }

    // Render the selected application section.
    const renderSection = () => {
        switch (activeSection) {

            case 'educational-centers':
                return <AdministrationPage />

            default:
                return (
                    <PageHeader
                        title={
                            navigationItems.find(
                                (item) => item.id === activeSection
                            )?.label ?? 'Inicio'
                        }
                    />
                )
        }
    }

    return (
        <PrivateLayout
            username={session.username}
            onLogout={handleLogout}
            activeSection={activeSection}
            onNavigate={setActiveSection}
        >
            {renderSection()}
        </PrivateLayout>
    )
}

export default App