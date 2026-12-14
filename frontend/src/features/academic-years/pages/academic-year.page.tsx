import CrudPage from '../../educational-administration/components/CrudPage'
import AcademicYearFormFields from '../components/academic-year.form-fields'
import { academicYearCrudService } from '../services/academic-year.adapter'

import type {
    AcademicYear,
    AcademicYearFormData
} from '../types/academic-year'

// Default values for new academic years.
const initialValues: AcademicYearFormData = {
    name: '',
    startDate: '',
    endDate: '',
    isActive: true
}

// Convert an existing academic year into form data.
function toFormData(year: AcademicYear): AcademicYearFormData {
    return {
        name: year.name,
        startDate: year.startDate.slice(0, 10),
        endDate: year.endDate.slice(0, 10),
        isActive: year.isActive
    }
}

// Format dates for display without timezone conversion.
function formatDate(value: string): string {
    return value.slice(0, 10).split('-').reverse().join('/')
}

// Validate academic year form data.
function validate(data: AcademicYearFormData): string | null {
    if (!data.name.trim()) {
        return 'El nombre del curso académico es obligatorio.'
    }

    if (!data.startDate || !data.endDate) {
        return 'Las fechas de inicio y finalización son obligatorias.'
    }

    if (data.endDate < data.startDate) {
        return 'La fecha de finalización no puede ser anterior a la de inicio.'
    }

    return null
}

// Academic year administration page.
export default function AcademicYearPage() {
    return (
        <CrudPage<AcademicYear, AcademicYearFormData>
            title="Cursos académicos"
            description="Consulta y gestiona los cursos académicos."
            entityLabel="curso académico"
            service={academicYearCrudService}
            initialValues={initialValues}
            toFormData={toFormData}
            getItemName={(year) => year.name}

            matchesSearch={(year, search) =>
                [
                    year.name,
                    formatDate(year.startDate),
                    formatDate(year.endDate)
                ].some((value) =>
                    value.toLowerCase().includes(search)
                )
            }

            columns={[
                {
                    key: 'name',
                    header: 'Curso académico',
                    render: (year) => year.name
                },
                {
                    key: 'startDate',
                    header: 'Fecha de inicio',
                    render: (year) => formatDate(year.startDate)
                },
                {
                    key: 'endDate',
                    header: 'Fecha de finalización',
                    render: (year) => formatDate(year.endDate)
                },
                {
                    key: 'isActive',
                    header: 'Estado',
                    render: (year) => (
                        <span
                            className={
                                year.isActive
                                    ? 'rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-800'
                                    : 'rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600'
                            }
                        >
                            {year.isActive ? 'Activo' : 'Inactivo'}
                        </span>
                    )
                }
            ]}

            renderFields={(values, onChange, disabled) => (
                <AcademicYearFormFields
                    values={values}
                    onChange={onChange}
                    disabled={disabled}
                />
            )}

            validate={validate}

            // Temporary UI access until RBAC integration.
            canCreate={true}
            canEdit={() => true}
            canDelete={() => true}
        />
    )
}