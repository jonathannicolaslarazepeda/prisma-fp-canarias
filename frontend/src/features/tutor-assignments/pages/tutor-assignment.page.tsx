import CrudPage from '../../educational-administration/components/CrudPage'
import { useRelatedItems } from '../../educational-administration/hooks/useRelatedItems'

import TutorAssignmentFormFields from '../components/tutor-assignment.form-fields'

import { tutorAssignmentCrudService } from '../services/tutor-assignment.adapter'
import { tutorLookupService } from '../services/tutor-lookup.service'
import { trainingProgramService } from '../../training-programs/services/training-program.service'
import { academicYearService } from '../../academic-years/services/academic-year.service'

import type {
    TutorAssignment,
    TutorAssignmentFormData
} from '../types/tutor-assignment'

// Default values for new tutor assignments.
const initialValues: TutorAssignmentFormData = {
    tutorId: 0,
    programId: 0,
    academicYearId: 0,
    assignedAt: ''
}

// Convert a timestamp into a local datetime input value.
function toLocalDateTime(value: string): string {
    const date = new Date(value)

    if (Number.isNaN(date.getTime())) {
        return ''
    }

    const localDate = new Date(
        date.getTime() - date.getTimezoneOffset() * 60000
    )

    return localDate.toISOString().slice(0, 16)
}

// Convert an existing assignment into form data.
function toFormData(
    assignment: TutorAssignment
): TutorAssignmentFormData {
    return {
        tutorId: assignment.tutorId,
        programId: assignment.programId,
        academicYearId: assignment.academicYearId,
        assignedAt: toLocalDateTime(assignment.assignedAt)
    }
}

// Format assignment dates for display.
function formatDate(value: string): string {
    const date = new Date(value)

    return Number.isNaN(date.getTime())
        ? '—'
        : date.toLocaleString('es-ES')
}

// Validate tutor assignment form data.
function validate(
    data: TutorAssignmentFormData
): string | null {

    if (!Number.isInteger(data.tutorId) || data.tutorId <= 0) {
        return 'Selecciona un tutor.'
    }

    if (!Number.isInteger(data.programId) || data.programId <= 0) {
        return 'Selecciona un ciclo formativo.'
    }

    if (
        !Number.isInteger(data.academicYearId) ||
        data.academicYearId <= 0
    ) {
        return 'Selecciona un curso académico.'
    }

    if (
        data.assignedAt &&
        Number.isNaN(new Date(data.assignedAt).getTime())
    ) {
        return 'La fecha de asignación no es válida.'
    }

    return null
}

// Tutor assignment administration page.
export default function TutorAssignmentPage() {

    const tutors = useRelatedItems(tutorLookupService.getAll)
    const programs = useRelatedItems(trainingProgramService.getAll)
    const academicYears = useRelatedItems(academicYearService.getAll)

    const relatedLoading =
        tutors.loading ||
        programs.loading ||
        academicYears.loading

    const relatedError =
        tutors.error ||
        programs.error ||
        academicYears.error

    const canWrite =
        !relatedLoading &&
        !relatedError &&
        tutors.items.length > 0 &&
        programs.items.length > 0 &&
        academicYears.items.length > 0

    // Resolve related entity names.
    const getTutorName = (id: number) => {
        const tutor = tutors.items.find(
            (item) => item.id === id
        )

        return tutor
            ? `${tutor.firstName} ${tutor.lastName}`
            : `Tutor #${id}`
    }

    const getProgramName = (id: number) =>
        programs.items.find((program) => program.id === id)?.name
        ?? `Ciclo #${id}`

    const getAcademicYearName = (id: number) =>
        academicYears.items.find((year) => year.id === id)?.name
        ?? `Curso #${id}`

    return (
        <div className="flex flex-col gap-5">

            {relatedLoading && (
                <p role="status" className="text-sm text-gray-600">
                    Cargando tutores, ciclos y cursos académicos...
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
                    Debe existir al menos un tutor activo, un ciclo
                    formativo y un curso académico para gestionar
                    asignaciones.
                </p>
            )}

            <CrudPage<TutorAssignment, TutorAssignmentFormData>

                title="Asignaciones de tutores"

                description="Consulta y gestiona los tutores asignados a los ciclos formativos."

                entityLabel="asignación de tutor"

                service={tutorAssignmentCrudService}

                initialValues={initialValues}

                toFormData={toFormData}

                getItemName={(assignment) =>
                    `${getTutorName(assignment.tutorId)} - ${getProgramName(assignment.programId)}`
                }

                matchesSearch={(assignment, search) =>
                    [
                        getTutorName(assignment.tutorId),
                        getProgramName(assignment.programId),
                        getAcademicYearName(assignment.academicYearId),
                        formatDate(assignment.assignedAt)
                    ].some((value) =>
                        value.toLowerCase().includes(search)
                    )
                }

                columns={[
                    {
                        key: 'tutor',
                        header: 'Tutor',
                        render: (assignment) =>
                            getTutorName(assignment.tutorId)
                    },
                    {
                        key: 'program',
                        header: 'Ciclo formativo',
                        render: (assignment) =>
                            getProgramName(assignment.programId)
                    },
                    {
                        key: 'academicYear',
                        header: 'Curso académico',
                        render: (assignment) =>
                            getAcademicYearName(
                                assignment.academicYearId
                            )
                    },
                    {
                        key: 'assignedAt',
                        header: 'Fecha de asignación',
                        render: (assignment) =>
                            formatDate(assignment.assignedAt)
                    }
                ]}

                renderFields={(values, onChange, disabled) => (
                    <TutorAssignmentFormFields
                        values={values}
                        onChange={onChange}
                        disabled={disabled || !canWrite}
                        tutors={tutors.items}
                        programs={programs.items}
                        academicYears={academicYears.items}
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