import Button from '../../../components/ui/Button'

interface CrudActionsProps {
  itemName: string
  onEdit: () => void
  onDelete: () => void
  canEdit?: boolean
  canDelete?: boolean
  disabled?: boolean
}

// Reusable row actions for educational administration.
export default function CrudActions({
  itemName,
  onEdit,
  onDelete,
  canEdit = false,
  canDelete = false,
  disabled = false
}: CrudActionsProps) {

  // Display read-only access when no write actions are allowed.
  if (!canEdit && !canDelete) {
    return (
      <span className="text-sm text-gray-500">
        Solo lectura
      </span>
    )
  }

  return (
    <div className="flex flex-wrap items-center gap-2">

      {canEdit && (
        <Button
          variant="secondary"
          onClick={onEdit}
          disabled={disabled}
          aria-label={`Editar ${itemName}`}
        >
          Editar
        </Button>
      )}

      {canDelete && (
        <Button
          variant="secondary"
          onClick={onDelete}
          disabled={disabled}
          aria-label={`Eliminar ${itemName}`}
        >
          Eliminar
        </Button>
      )}

    </div>
  )
}