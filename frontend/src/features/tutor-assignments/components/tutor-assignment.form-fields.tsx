import { Input } from '../../../components/ui/Input'
import Select from '../../../components/ui/Select'

import type { TutorAssignmentFormData } from '../types/tutor-assignment'
import type { TutorLookup } from '../services/tutor-lookup.service'
import type { TrainingProgram } from '../../training-programs/types/training-program'
import type { AcademicYear } from '../../academic-years/types/academic-year'

interface TutorAssignmentFormFieldsProps {
  values: TutorAssignmentFormData
  onChange: (values: TutorAssignmentFormData) => void
  disabled: boolean
  tutors: TutorLookup[]
  programs: TrainingProgram[]
  academicYears: AcademicYear[]
}

// Tutor assignment specific form fields.
export default function TutorAssignmentFormFields({
  values,
  onChange,
  disabled,
  tutors,
  programs,
  academicYears
}: TutorAssignmentFormFieldsProps) {

  return (
    <div className="flex flex-col gap-5">

      <Select
        label="Tutor"
        value={values.tutorId || ''}
        options={tutors.map((tutor) => ({
          value: tutor.id,
          label: `${tutor.firstName} ${tutor.lastName}`
        }))}
        onChange={(event) =>
          onChange({
            ...values,
            tutorId: Number(event.target.value)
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

      <Input
        label="Fecha de asignación"
        type="datetime-local"
        value={values.assignedAt}
        onChange={(event) =>
          onChange({
            ...values,
            assignedAt: event.target.value
          })
        }
        disabled={disabled}
      />

    </div>
  )
}