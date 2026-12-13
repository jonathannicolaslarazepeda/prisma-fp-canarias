import { useId } from 'react'
import { Input } from '../../../components/ui/Input'

import type {
    ProfessionalFamilyFormData
} from '../types/professional-family'

interface ProfessionalFamilyFormFieldsProps {
    values: ProfessionalFamilyFormData
    onChange: (values: ProfessionalFamilyFormData) => void
    disabled: boolean
}

// Professional family specific form fields.
export default function ProfessionalFamilyFormFields({
    values,
    onChange,
    disabled
}: ProfessionalFamilyFormFieldsProps) {

    const descriptionId = useId()

    return (
        <div className="flex flex-col gap-5">

            <Input
                label="Nombre de la familia profesional"
                value={values.name}
                onChange={(event) =>
                    onChange({
                        ...values,
                        name: event.target.value
                    })
                }
                required
                disabled={disabled}
            />

            <Input
                label="Código"
                value={values.code}
                onChange={(event) =>
                    onChange({
                        ...values,
                        code: event.target.value
                    })
                }
                required
                disabled={disabled}
            />

            <div className="flex flex-col gap-2">

                <label
                    htmlFor={descriptionId}
                    className="text-sm font-semibold text-ink"
                >
                    Descripción
                </label>

                <textarea
                    id={descriptionId}
                    value={values.description ?? ''}
                    onChange={(event) =>
                        onChange({
                            ...values,
                            description: event.target.value
                        })
                    }
                    rows={4}
                    disabled={disabled}
                    placeholder="Introduce una descripción"
                    className="w-full rounded-control border border-gray-300 bg-white p-3 text-sm text-ink outline-none focus:border-primary focus:ring-1 focus:ring-primary disabled:opacity-50"
                />

            </div>

        </div>
    )
}