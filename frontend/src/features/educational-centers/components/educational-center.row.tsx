import Button from '../../../components/ui/Button'
import type { EducationalCenter } from '../types/educational-center'

// Define the educational center row properties.
interface EducationalCenterRowProps {
  center: EducationalCenter
  onEdit: (center: EducationalCenter) => void
  onDelete: (center: EducationalCenter) => void
  disabled?: boolean
}

// Reusable actions for an educational center table row.
export default function EducationalCenterRow({
  center,
  onEdit,
  onDelete,
  disabled = false,
}: EducationalCenterRowProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">

      {/* Edit the selected educational center */}
      <Button
        type="button"
        variant="secondary"
        onClick={() => onEdit(center)}
        disabled={disabled}
        aria-label={`Editar ${center.name}`}
      >
        Editar
      </Button>

      {/* Request educational center deletion */}
      <Button
        type="button"
        variant="secondary"
        onClick={() => onDelete(center)}
        disabled={disabled}
        aria-label={`Eliminar ${center.name}`}
      >
        Eliminar
      </Button>

    </div>
  )
}