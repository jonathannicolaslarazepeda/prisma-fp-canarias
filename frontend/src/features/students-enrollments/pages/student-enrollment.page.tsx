import CrudPage from '../../educational-administration/components/CrudPage'
import { useRelatedItems } from '../../educational-administration/hooks/useRelatedItems'

import StudentEnrollmentFormFields from '../components/student-enrollment.form-fields'

import { studentEnrollmentCrudService } from '../services/student-enrollment.adapter'
import { studentLookupService } from '../services/student-lookup.service'
import { trainingProgramService } from '../../training-programs/services/training-program.service'
import { academicYearService } from '../../academic-years/services/academic-year.service'

import type {
    StudentEnrollment,
    StudentEnrollmentFormData
} from '../types/student-enrollment'

// Default values for new student enrollments.
const initialValues: StudentEnrollmentFormData = {
    studentId: 0,
    programId: 0,
    academicYearId: 0,
    enrollmentDate: '',
    graduationDate: null,
    status: 'Matriculado'
}

// Convert an existing enrollment into form data.
function toFormData(
    enrollment: StudentEnrollment
): StudentEnrollmentFormData {
    return {
        studentId: enrollment.studentId,
        programId: enrollment.programId,
        academicYearId: enrollment.academicYearId,
        enrollmentDate: enrollment.enrollmentDate.slice(0, 10),
        graduationDate: enrollment.graduationDate?.slice(0, 10) ?? null,
        status: enrollment.status
    }
}

// Format dates without timezone conversion.
function formatDate(value: string | null): string {
    return value
        ? value.slice(0, 10).split('-').reverse().join('/')
        : '—'
}

// Validate enrollment form data.
function validate(
    data: StudentEnrollmentFormData
): string | null {

    if (!Number.isInteger(data.studentId) || data.studentId <= 0) {
        return 'Selecciona un alumno.'
    }

    if (!Number.isInteger(data.programId) || data.programId <= 0) {
        return 'Selecciona un ciclo formativo.'
    }

    if (!Number.isInteger(data.academicYearId) || data.academicYearId <= 0) {
        return 'Selecciona un curso académico.'
    }

    if (!data.enrollmentDate) {
        return 'La fecha de matrícula es obligatoria.'
    }

    if (
        data.graduationDate &&
        data.graduationDate < data.enrollmentDate
    ) {
        return 'La fecha de graduación no puede ser anterior a la matrícula.'
    }

    if (!data.status.trim()) {
        return 'El estado es obligatorio.'
    }

    if (data.status.length > 50) {
        return 'El estado no puede superar los 50 caracteres.'
    }

    return null
}

// Student enrollment administration page.
export default function StudentEnrollmentPage() {

    const students = useRelatedItems(studentLookupService.getAll)
    const programs = useRelatedItems(trainingProgramService.getAll)
    const academicYears = useRelatedItems(academicYearService.getAll)

    const relatedLoading =
        students.loading ||
        programs.loading ||
        academicYears.loading

    const relatedError =
        students.error ||
        programs.error ||
        academicYears.error

    const canWrite =
        !relatedLoading &&
        !relatedError &&
        students.items.length > 0 &&
        programs.items.length > 0 &&
        academicYears.items.length > 0

    // Resolve related entity names.
    const getStudentName = (id: number) => {
        const student = students.items.find(
            (item) => item.id === id
        )

        return student
            ? `${student.firstName} ${student.lastName}`
            : `Alumno #${id}`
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
                    Cargando alumnos, ciclos y cursos académicos...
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
                    Debe existir al menos un alumno, un ciclo formativo
                    y un curso académico para gestionar matrículas.
                </p>
            )}

            <CrudPage<StudentEnrollment, StudentEnrollmentFormData>

                title="Matrículas"

                description="Consulta y gestiona las matrículas del alumnado."

                entityLabel="matrícula"

                service={studentEnrollmentCrudService}

                initialValues={initialValues}

                toFormData={toFormData}

                getItemName={(enrollment) =>
                    `${getStudentName(enrollment.studentId)} - ${getProgramName(enrollment.programId)}`
                }

                matchesSearch={(enrollment, search) =>
                    [
                        getStudentName(enrollment.studentId),
                        getProgramName(enrollment.programId),
                        getAcademicYearName(enrollment.academicYearId),
                        enrollment.status
                    ].some((value) =>
                        value.toLowerCase().includes(search)
                    )
                }

                columns={[
                    {
                        key: 'student',
                        header: 'Alumno',
                        render: (enrollment) =>
                            getStudentName(enrollment.studentId)
                    },
                    {
                        key: 'program',
                        header: 'Ciclo formativo',
                        render: (enrollment) =>
                            getProgramName(enrollment.programId)
                    },
                    {
                        key: 'academicYear',
                        header: 'Curso académico',
                        render: (enrollment) =>
                            getAcademicYearName(enrollment.academicYearId)
                    },
                    {
                        key: 'enrollmentDate',
                        header: 'Fecha de matrícula',
                        render: (enrollment) =>
                            formatDate(enrollment.enrollmentDate)
                    },
                    {
                        key: 'graduationDate',
                        header: 'Fecha de graduación',
                        render: (enrollment) =>
                            formatDate(enrollment.graduationDate)
                    },
                    {
                        key: 'status',
                        header: 'Estado',
                        render: (enrollment) => enrollment.status
                    }
                ]}

                renderFields={(values, onChange, disabled) => (
                    <StudentEnrollmentFormFields
                        values={values}
                        onChange={onChange}
                        disabled={disabled || !canWrite}
                        students={students.items}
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