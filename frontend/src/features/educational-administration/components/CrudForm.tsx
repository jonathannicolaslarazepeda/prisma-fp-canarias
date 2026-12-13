import { useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import Button from '../../../components/ui/Button'

interface CrudFormProps<TFormData> {
    initialValues: TFormData
    renderFields: (
        values: TFormData,
        onChange: (values: TFormData) => void,
        disabled: boolean
    ) => ReactNode
    onSubmit: (data: TFormData) => Promise<void>
    onCancel: () => void
    validate?: (data: TFormData) => string | null
    saving?: boolean
    submitLabel?: string
}

// Reusable form for educational administration entities.
export default function CrudForm<TFormData>({
    initialValues,
    renderFields,
    onSubmit,
    onCancel,
    validate,
    saving = false,
    submitLabel = 'Guardar'
}: CrudFormProps<TFormData>) {

    const [values, setValues] = useState<TFormData>(initialValues)
    const [error, setError] = useState('')

    // Validate and submit the form data.
    const handleSubmit = async (
        event: FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault()

        if (saving) return

        setError('')

        const validationError = validate?.(values)

        if (validationError) {
            setError(validationError)
            return
        }

        try {
            await onSubmit(values)
        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : 'No se pudo guardar el registro.'
            )
        }
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-6"
        >

            {renderFields(values, setValues, saving)}

            {error && (
                <p
                    role="alert"
                    className="rounded-control bg-red-50 p-3 text-sm text-red-700"
                >
                    {error}
                </p>
            )}

            <div className="flex flex-wrap justify-end gap-3 border-t border-gray-200 pt-5">

                <Button
                    type="button"
                    variant="secondary"
                    onClick={onCancel}
                    disabled={saving}
                >
                    Cancelar
                </Button>

                <Button
                    type="submit"
                    disabled={saving}
                >
                    {saving ? 'Guardando...' : submitLabel}
                </Button>

            </div>

        </form>
    )
}