export const navigationItems = [
    { id: 'home', label: 'Inicio' },
    { id: 'students', label: 'Alumnado' },
    { id: 'companies', label: 'Empresas' },
    { id: 'educational-centers', label: 'Centros educativos' }
] as const

export type Section = (typeof navigationItems)[number]['id']

interface NavigationProps {
    activeSection: Section
    onNavigate: (section: Section) => void
}

// Main application navigation.
export default function Navigation({
    activeSection,
    onNavigate
}: NavigationProps) {

    return (
        <nav
            aria-label="Navegación principal"
            className="overflow-x-auto border-b border-gray-200 bg-white"
        >
            <div className="mx-auto flex max-w-7xl gap-8 px-6">

                {navigationItems.map((item) => (
                    <button
                        key={item.id}
                        type="button"
                        onClick={() => onNavigate(item.id)}
                        aria-current={
                            activeSection === item.id
                                ? 'page'
                                : undefined
                        }
                        className={`min-h-16 whitespace-nowrap border-b-2 text-sm font-semibold transition-colors ${
                            activeSection === item.id
                                ? 'border-primary text-primary'
                                : 'border-transparent text-ink hover:text-primary'
                        }`}
                    >
                        {item.label}
                    </button>
                ))}

            </div>
        </nav>
    )
}