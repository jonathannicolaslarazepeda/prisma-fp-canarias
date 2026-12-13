import CrudPage from '../../educational-administration/components/CrudPage'
import { useRelatedItems } from '../../educational-administration/hooks/useRelatedItems'

import TrainingProgramFormFields from '../components/training-program.form-fields'
import { trainingProgramCrudService } from '../services/training-program.adapter'

import { educationalCenterService } from '../../educational-centers/services/educational-center.service'
import { professionalFamilyService } from '../../professional-families/services/professional-family.service'

import type {
    TrainingProgram,
    TrainingProgramFormData
} from '../types/training-program'

// Default values for new training programs.
const initialValues: TrainingProgramFormData = {
    familyId: 0,
    centerId: 0,
    name: '',
    code: '',
    level: '',
    isActive: true
}

// Convert an existing training program into form data.
function toFormData(
    program: TrainingProgram
): TrainingProgramFormData {
    return {
        familyId: program.familyId,
        centerId: program.centerId,
        name: program.name,
        code: program.code,
        level: program.level,
        isActive: program.isActive
    }
}

// Validate training program form data.
function validate(
    data: TrainingProgramFormData
): string | null {

    if (!data.name.trim() || !data.code.trim() || !data.level.trim()) {
        return 'El nombre, el código y el nivel son obligatorios.'
    }

    if (data.name.length > 150) {
        return 'El nombre no puede superar los 150 caracteres.'
    }

    if (data.code.length > 40) {
        return 'El código no puede superar los 40 caracteres.'
    }

    if (data.level.length > 80) {
        return 'El nivel no puede superar los 80 caracteres.'
    }

    if (!Number.isInteger(data.centerId) || data.centerId <= 0) {
        return 'Selecciona un centro educativo.'
    }

    if (!Number.isInteger(data.familyId) || data.familyId <= 0) {
        return 'Selecciona una familia profesional.'
    }

    return null
}

// Training program administration page.
export default function TrainingProgramPage() {

    const centers = useRelatedItems(
        educationalCenterService.getAll
    )

    const families = useRelatedItems(
        professionalFamilyService.getAll
    )

    const relatedLoading = centers.loading || families.loading
    const relatedError = centers.error || families.error

    const canWrite =
        !relatedLoading &&
        !relatedError &&
        centers.items.length > 0 &&
        families.items.length > 0

    // Resolve related entity names.
    const getCenterName = (id: number) =>
        centers.items.find((center) => center.id === id)?.name
        ?? `Centro #${id}`

    const getFamilyName = (id: number) =>
        families.items.find((family) => family.id === id)?.name
        ?? `Familia #${id}`

    return (
        <div className="flex flex-col gap-5">

            {relatedLoading && (
                <p role="status" className="text-sm text-gray-600">
                    Cargando centros y familias profesionales...
                </p>
            )}

            {relatedError && (
                <p
                    role="alert"
                    className="rounded-control bg-red-50 p-4 text-sm text-red-700"
                >
                    {relatedError}
                </p>
            )}

            {!relatedLoading && !relatedError && !canWrite && (
                <p className="rounded-control border border-gray-200 bg-white p-4 text-sm text-gray-600">
                    Debe existir al menos un centro educativo y una
                    familia profesional para gestionar ciclos formativos.
                </p>
            )}

            <CrudPage<TrainingProgram, TrainingProgramFormData>

                title="Ciclos formativos"

                description="Consulta y gestiona la oferta formativa de los centros educativos."

                entityLabel="ciclo formativo"

                service={trainingProgramCrudService}

                initialValues={initialValues}

                toFormData={toFormData}

                getItemName={(program) => program.name}

                matchesSearch={(program, search) =>
                    [
                        program.name,
                        program.code,
                        program.level,
                        getCenterName(program.centerId),
                        getFamilyName(program.familyId)
                    ].some((value) =>
                        value.toLowerCase().includes(search)
                    )
                }

                columns={[
                    {
                        key: 'code',
                        header: 'Código',
                        render: (program) => program.code
                    },
                    {
                        key: 'name',
                        header: 'Ciclo formativo',
                        render: (program) => program.name
                    },
                    {
                        key: 'level',
                        header: 'Nivel',
                        render: (program) => program.level
                    },
                    {
                        key: 'center',
                        header: 'Centro educativo',
                        render: (program) =>
                            getCenterName(program.centerId)
                    },
                    {
                        key: 'family',
                        header: 'Familia profesional',
                        render: (program) =>
                            getFamilyName(program.familyId)
                    },
                    {
                        key: 'isActive',
                        header: 'Estado',
                        render: (program) => (
                            <span
                                className={
                                    program.isActive
                                        ? 'rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-800'
                                        : 'rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600'
                                }
                            >
                                {program.isActive
                                    ? 'Activo'
                                    : 'Inactivo'}
                            </span>
                        )
                    }
                ]}

                renderFields={(values, onChange, disabled) => (
                    <TrainingProgramFormFields
                        values={values}
                        onChange={onChange}
                        disabled={disabled || !canWrite}
                        centers={centers.items}
                        families={families.items}
                    />
                )}

                validate={validate}

                // Temporary UI access until RBAC integration.
                canCreate={canWrite}
                canEdit={() => canWrite}
                canDelete={() => true}

            />

        </div>
    )
}