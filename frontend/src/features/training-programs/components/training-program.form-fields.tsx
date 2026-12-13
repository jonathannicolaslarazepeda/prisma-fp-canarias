import { Input } from '../../../components/ui/Input'
import Select from '../../../components/ui/Select'

import type { TrainingProgramFormData } from '../types/training-program'

import type { EducationalCenter } from '../../educational-centers/types/educational-center'
import type { ProfessionalFamily } from '../../professional-families/types/professional-family'

interface TrainingProgramFormFieldsProps {
    values: TrainingProgramFormData
    onChange: (values: TrainingProgramFormData) => void
    disabled: boolean
    centers: EducationalCenter[]
    families: ProfessionalFamily[]
}

// Training program specific form fields.
export default function TrainingProgramFormFields({
    values,
    onChange,
    disabled,
    centers,
    families
}: TrainingProgramFormFieldsProps) {

    return (
        <div className="flex flex-col gap-5">

            <Input
                label="Nombre del ciclo formativo"
                value={values.name}
                maxLength={150}
                onChange={(event) =>
                    onChange({
                        ...values,
                        name: event.target.value
                    })
                }
                required
                disabled={disabled}
            />

            <div className="grid gap-5 sm:grid-cols-2">

                <Input
                    label="Código"
                    value={values.code}
                    maxLength={40}
                    onChange={(event) =>
                        onChange({
                            ...values,
                            code: event.target.value
                        })
                    }
                    required
                    disabled={disabled}
                />

                <Input
                    label="Nivel"
                    value={values.level}
                    maxLength={80}
                    placeholder="Grado Superior"
                    onChange={(event) =>
                        onChange({
                            ...values,
                            level: event.target.value
                        })
                    }
                    required
                    disabled={disabled}
                />

            </div>

            <Select
                label="Centro educativo"
                value={values.centerId || ''}
                options={centers.map((center) => ({
                    value: center.id,
                    label: center.name
                }))}
                onChange={(event) =>
                    onChange({
                        ...values,
                        centerId: Number(event.target.value)
                    })
                }
                required
                disabled={disabled}
            />

            <Select
                label="Familia profesional"
                value={values.familyId || ''}
                options={families.map((family) => ({
                    value: family.id,
                    label: family.name
                }))}
                onChange={(event) =>
                    onChange({
                        ...values,
                        familyId: Number(event.target.value)
                    })
                }
                required
                disabled={disabled}
            />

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

                Ciclo formativo activo

            </label>

        </div>
    )
}