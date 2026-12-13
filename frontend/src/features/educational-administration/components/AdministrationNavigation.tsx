export const administrationItems = [
    { id: 'educational-centers', label: 'Centros educativos' },
    { id: 'academic-years', label: 'Cursos académicos' },
    { id: 'professional-families', label: 'Familias profesionales' },
    { id: 'training-programs', label: 'Ciclos formativos' },
    { id: 'tutor-assignments', label: 'Asignaciones de tutores' },
    { id: 'students-enrollments', label: 'Matrículas' }
] as const

export type AdministrationSection =
    (typeof administrationItems)[number]['id']

interface AdministrationNavigationProps {
    activeSection: AdministrationSection
    onNavigate: (section: AdministrationSection) => void
}

// Secondary navigation for educational administration.
export default function AdministrationNavigation({
    activeSection,
    onNavigate
}: AdministrationNavigationProps) {

    return (
        <nav
            aria-label="Administración educativa"
            className="rounded-control border border-gray-200 bg-white p-3"
        >
            <div className="flex flex-wrap gap-2">

                {administrationItems.map((item) => (
                    <button
                        key={item.id}
                        type="button"
                        onClick={() => onNavigate(item.id)}
                        aria-current={
                            activeSection === item.id
                                ? 'page'
                                : undefined
                        }
                        className={`min-h-11 rounded-control border px-4 text-sm font-semibold transition-colors ${
                            activeSection === item.id
                                ? 'border-primary bg-primary text-white'
                                : 'border-gray-200 bg-white text-primary hover:border-primary hover:bg-canvas'
                        }`}
                    >
                        {item.label}
                    </button>
                ))}

            </div>
        </nav>
    )
}