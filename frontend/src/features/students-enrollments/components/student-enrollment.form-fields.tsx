import { Input } from '../../../components/ui/Input'
import Select from '../../../components/ui/Select'

import type { StudentEnrollmentFormData } from '../types/student-enrollment'
import type { StudentLookup } from '../services/student-lookup.service'
import type { TrainingProgram } from '../../training-programs/types/training-program'
import type { AcademicYear } from '../../academic-years/types/academic-year'

interface StudentEnrollmentFormFieldsProps {
    values: StudentEnrollmentFormData
    onChange: (values: StudentEnrollmentFormData) => void
    disabled: boolean
    students: StudentLookup[]
    programs: TrainingProgram[]
    academicYears: AcademicYear[]
}

// Student enrollment specific form fields.
export default function StudentEnrollmentFormFields({
    values,
    onChange,
    disabled,
    students,
    programs,
    academicYears
}: StudentEnrollmentFormFieldsProps) {

    return (
        <div className="flex flex-col gap-5">

            <Select
                label="Alumno"
                value={values.studentId || ''}
                options={students.map((student) => ({
                    value: student.id,
                    label: `${student.firstName} ${student.lastName}`
                }))}
                onChange={(event) =>
                    onChange({
                        ...values,
                        studentId: Number(event.target.value)
                    })
                }
                required
                disabled={disabled}
            />

            <Select
                label="Ciclo formativo"
                value={values.programId || ''}
                options={programs.map((program) => ({
                    value: program.id,
                    label: `${program.code} - ${program.name}`
                }))}
                onChange={(event) =>
                    onChange({
                        ...values,
                        programId: Number(event.target.value)
                    })
                }
                required
                disabled={disabled}
            />

            <Select
                label="Curso académico"
                value={values.academicYearId || ''}
                options={academicYears.map((year) => ({
                    value: year.id,
                    label: year.name
                }))}
                onChange={(event) =>
                    onChange({
                        ...values,
                        academicYearId: Number(event.target.value)
                    })
                }
                required
                disabled={disabled}
            />

            <div className="grid gap-5 sm:grid-cols-2">

                <Input
                    label="Fecha de matrícula"
                    type="date"
                    value={values.enrollmentDate}
                    onChange={(event) =>
                        onChange({
                            ...values,
                            enrollmentDate: event.target.value
                        })
                    }
                    required
                    disabled={disabled}
                />

                <Input
                    label="Fecha de graduación"
                    type="date"
                    value={values.graduationDate ?? ''}
                    min={values.enrollmentDate || undefined}
                    onChange={(event) =>
                        onChange({
                            ...values,
                            graduationDate: event.target.value || null
                        })
                    }
                    disabled={disabled}
                />

            </div>

            <Input
                label="Estado"
                value={values.status}
                maxLength={50}
                onChange={(event) =>
                    onChange({
                        ...values,
                        status: event.target.value
                    })
                }
                required
                disabled={disabled}
            />

        </div>
    )
}