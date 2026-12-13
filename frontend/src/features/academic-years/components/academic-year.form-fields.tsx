import { Input } from '../../../components/ui/Input'
import type { AcademicYearFormData } from '../types/academic-year'

interface AcademicYearFormFieldsProps {
    values: AcademicYearFormData
    onChange: (values: AcademicYearFormData) => void
    disabled: boolean
}

// Academic year specific form fields.
export default function AcademicYearFormFields({
    values,
    onChange,
    disabled
}: AcademicYearFormFieldsProps) {

    return (
        <div className="flex flex-col gap-5">

            <Input
                label="Nombre del curso académico"
                placeholder="2026/2027"
                value={values.name}
                onChange={(event) =>
                    onChange({ ...values, name: event.target.value })
                }
                required
                disabled={disabled}
            />

            <div className="grid gap-5 sm:grid-cols-2">

                <Input
                    label="Fecha de inicio"
                    type="date"
                    value={values.startDate}
                    onChange={(event) =>
                        onChange({
                            ...values,
                            startDate: event.target.value
                        })
                    }
                    required
                    disabled={disabled}
                />

                <Input
                    label="Fecha de finalización"
                    type="date"
                    value={values.endDate}
                    min={values.startDate || undefined}
                    onChange={(event) =>
                        onChange({
                            ...values,
                            endDate: event.target.value
                        })
                    }
                    required
                    disabled={disabled}
                />

            </div>

            <label className="flex items-center gap-3 text-sm font-medium">
                <input
                    type="checkbox"
                    checked={values.isActive}
                    onChange={(event) =>
                        onChange({
                            ...values,
                            isActive: event.target.checked
                        })
                    }
                    disabled={disabled}
                    className="size-4 accent-primary"
                />
                Curso académico activo
            </label>

        </div>
    )
}