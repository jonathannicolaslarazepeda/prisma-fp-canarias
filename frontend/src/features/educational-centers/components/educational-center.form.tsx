import { useState } from 'react'
import type { FormEvent } from 'react'
import Button from '../../../components/ui/Button'
import EducationalCenterFormFields from './educational-center.form-fields'
import type {
  EducationalCenter,
  EducationalCenterFormData,
} from '../types/educational-center'

// Define the form properties.
interface EducationalCenterFormProps {
  center?: EducationalCenter
  onSubmit: (data: EducationalCenterFormData) => Promise<void>
  onCancel: () => void
  saving?: boolean
}

// Reusable form for creating and editing educational centers.
export default function EducationalCenterForm({
  center,
  onSubmit,
  onCancel,
  saving = false,
}: EducationalCenterFormProps) {

  // Initialize the form with existing or default values.
  const [values, setValues] = useState<EducationalCenterFormData>({
    name: center?.name ?? '',
    code: center?.code ?? '',
    logoUrl: center?.logoUrl ?? '',
    address: center?.address ?? '',
    isActive: center?.isActive ?? true,
  })

  // Manage form validation and request errors.
  const [error, setError] = useState('')

  // Validate and submit the form data.
  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault()

    if (saving) return

    setError('')

    // Normalize text fields before submitting.
    const data: EducationalCenterFormData = {
      ...values,
      name: values.name.trim(),
      code: values.code.trim(),
      logoUrl: values.logoUrl.trim(),
      address: values.address.trim(),
    }

    // Validate required fields.
    if (!data.name || !data.code) {
      setError('El nombre y el código del centro son obligatorios.')
      return
    }

    if (data.name.length > 255) {
      setError('El nombre no puede superar los 255 caracteres.')
      return
    }

    if (data.code.length > 100) {
      setError('El código no puede superar los 100 caracteres.')
      return
    }

    if (data.address.length > 255) {
      setError('La dirección no puede superar los 255 caracteres.')
      return
    }

    if (data.logoUrl.length > 255) {
      setError('La URL del logotipo no puede superar los 255 caracteres.')
      return
    }

    try {
      await onSubmit(data)
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : 'No se pudo guardar el centro educativo.'
      )
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-6"
    >

      {/* Required fields information */}
      <p className="text-sm text-gray-600">
        Los campos marcados con * son obligatorios.
      </p>

      {/* Reusable educational center fields */}
      <EducationalCenterFormFields
        values={values}
        onChange={setValues}
        disabled={saving}
      />

      {/* Display validation or API errors */}
      {error && (
        <p
          role="alert"
          className="rounded-control border border-red-200 bg-red-50 p-3 text-sm text-red-700"
        >
          {error}
        </p>
      )}

      {/* Form actions */}
      <div className="flex flex-wrap justify-end gap-3 border-t border-gray-200 pt-6">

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
          {saving
            ? 'Guardando...'
            : center
              ? 'Guardar cambios'
              : 'Guardar centro'}
        </Button>

      </div>

    </form>
  )
}