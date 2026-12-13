import { Input } from '../../../components/ui/Input'
import type { EducationalCenterFormData } from '../types/educational-center'

// Define the form field properties.
interface EducationalCenterFormFieldsProps {
  values: EducationalCenterFormData
  onChange: (values: EducationalCenterFormData) => void
  disabled?: boolean
}

// Reusable fields for creating and editing educational centers.
export default function EducationalCenterFormFields({
  values,
  onChange,
  disabled = false,
}: EducationalCenterFormFieldsProps) {

  // Update a single field while preserving the remaining values.
  const updateField = <K extends keyof EducationalCenterFormData,>(
    field: K,
    value: EducationalCenterFormData[K]
  ) => {
    onChange({
      ...values,
      [field]: value,
    })
  }

  return (
    <div className="flex flex-col gap-6">

      {/* Basic educational center information */}
      <section className="flex flex-col gap-4">
        <h3 className="text-lg font-semibold text-ink">
          Datos básicos del centro
        </h3>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

          <Input
            label="Nombre del centro"
            name="name"
            value={values.name}
            onChange={(event) =>
              updateField('name', event.target.value)
            }
            placeholder="Introduce el nombre del centro"
            maxLength={255}
            disabled={disabled}
            required
          />

          <Input
            label="Código del centro"
            name="code"
            value={values.code}
            onChange={(event) =>
              updateField('code', event.target.value)
            }
            placeholder="Introduce el código del centro"
            maxLength={100}
            disabled={disabled}
            required
          />

        </div>

        <Input
          label="Dirección"
          name="address"
          value={values.address}
          onChange={(event) =>
            updateField('address', event.target.value)
          }
          placeholder="Introduce la dirección del centro"
          maxLength={255}
          disabled={disabled}
        />

      </section>

      {/* Educational center identity */}
      <section className="flex flex-col gap-4">
        <h3 className="text-lg font-semibold text-ink">
          Identidad del centro
        </h3>

        <Input
          label="URL del logotipo"
          name="logoUrl"
          type="url"
          value={values.logoUrl}
          onChange={(event) =>
            updateField('logoUrl', event.target.value)
          }
          placeholder="https://ejemplo.es/logo.png"
          maxLength={255}
          disabled={disabled}
        />
      </section>

      {/* Educational center status */}
      <section className="flex flex-col gap-4">
        <h3 className="text-lg font-semibold text-ink">
          Estado del centro
        </h3>

        <label className="flex items-center gap-3 text-sm text-ink">
          <input
            type="checkbox"
            name="isActive"
            checked={values.isActive}
            onChange={(event) =>
              updateField('isActive', event.target.checked)
            }
            disabled={disabled}
            className="h-4 w-4 accent-primary"
          />

          Centro educativo activo
        </label>
      </section>

    </div>
  )
}