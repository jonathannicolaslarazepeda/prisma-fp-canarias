import CrudPage from '../../educational-administration/components/CrudPage'
import EducationalCenterFormFields from '../components/educational-center.form-fields'
import { educationalCenterCrudService } from '../services/educational-center.adapter'

import type {
    EducationalCenter,
    EducationalCenterFormData
} from '../types/educational-center'

// Default values for new educational centers.
const initialValues: EducationalCenterFormData = {
    name: '',
    code: '',
    logoUrl: '',
    address: '',
    isActive: true
}

// Convert an existing entity into form data.
function toFormData(
    center: EducationalCenter
): EducationalCenterFormData {
    return {
        name: center.name,
        code: center.code,
        logoUrl: center.logoUrl ?? '',
        address: center.address ?? '',
        isActive: center.isActive
    }
}

// Validate educational center form data.
function validate(
    data: EducationalCenterFormData
): string | null {

    if (!data.name.trim() || !data.code.trim()) {
        return 'El nombre y el código son obligatorios.'
    }

    if (data.name.length > 255) {
        return 'El nombre no puede superar los 255 caracteres.'
    }

    if (data.code.length > 100) {
        return 'El código no puede superar los 100 caracteres.'
    }

    if (data.address.length > 255) {
        return 'La dirección no puede superar los 255 caracteres.'
    }

    if (data.logoUrl.length > 255) {
        return 'La URL del logotipo no puede superar los 255 caracteres.'
    }

    return null
}

// Educational center administration page.
export default function EducationalCenterPage() {

    return (
        <CrudPage<EducationalCenter, EducationalCenterFormData>

            title="Centros educativos"

            description="Consulta y gestiona los centros educativos de PRISMA FP Canarias."

            entityLabel="centro educativo"

            service={educationalCenterCrudService}

            initialValues={initialValues}

            toFormData={toFormData}

            getItemName={(center) => center.name}

            matchesSearch={(center, search) =>
                [
                    center.name,
                    center.code,
                    center.address
                ].some((value) =>
                    (value ?? '').toLowerCase().includes(search)
                )
            }

            columns={[
                {
                    key: 'code',
                    header: 'Código',
                    render: (center) => center.code
                },
                {
                    key: 'name',
                    header: 'Nombre del centro',
                    render: (center) => center.name
                },
                {
                    key: 'address',
                    header: 'Dirección',
                    render: (center) => center.address || '—'
                },
                {
                    key: 'isActive',
                    header: 'Estado',
                    render: (center) => (
                        <span
                            className={
                                center.isActive
                                    ? 'rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-800'
                                    : 'rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600'
                            }
                        >
                            {center.isActive
                                ? 'Activo'
                                : 'Inactivo'}
                        </span>
                    )
                }
            ]}

            renderFields={(values, onChange, disabled) => (
                <EducationalCenterFormFields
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