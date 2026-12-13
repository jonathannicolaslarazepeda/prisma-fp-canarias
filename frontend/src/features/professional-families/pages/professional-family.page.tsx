import CrudPage from '../../educational-administration/components/CrudPage'
import ProfessionalFamilyFormFields from '../components/professional-family.form-fields'

import {
    professionalFamilyCrudService
} from '../services/professional-family.adapter'

import type {
    ProfessionalFamily,
    ProfessionalFamilyFormData
} from '../types/professional-family'

// Default values for new professional families.
const initialValues: ProfessionalFamilyFormData = {
    name: '',
    code: '',
    description: null
}

// Convert an existing professional family into form data.
function toFormData(
    family: ProfessionalFamily
): ProfessionalFamilyFormData {
    return {
        name: family.name,
        code: family.code,
        description: family.description
    }
}

// Validate professional family form data.
function validate(
    data: ProfessionalFamilyFormData
): string | null {

    if (!data.name.trim()) {
        return 'El nombre de la familia profesional es obligatorio.'
    }

    if (!data.code.trim()) {
        return 'El código es obligatorio.'
    }

    return null
}

// Professional family administration page.
export default function ProfessionalFamilyPage() {

    return (
        <CrudPage<ProfessionalFamily, ProfessionalFamilyFormData>

            title="Familias profesionales"
            description="Consulta y gestiona las familias profesionales de Formación Profesional."
            entityLabel="familia profesional"

            service={professionalFamilyCrudService}
            initialValues={initialValues}
            toFormData={toFormData}

            getItemName={(family) => family.name}

            matchesSearch={(family, search) =>
                [
                    family.name,
                    family.code,
                    family.description ?? ''
                ].some((value) =>
                    value.toLowerCase().includes(search)
                )
            }

            columns={[
                {
                    key: 'code',
                    header: 'Código',
                    render: (family) => family.code
                },
                {
                    key: 'name',
                    header: 'Familia profesional',
                    render: (family) => family.name
                },
                {
                    key: 'description',
                    header: 'Descripción',
                    render: (family) => family.description || '—'
                }
            ]}

            renderFields={(values, onChange, disabled) => (
                <ProfessionalFamilyFormFields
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