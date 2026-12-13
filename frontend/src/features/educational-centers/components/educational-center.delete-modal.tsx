import { useEffect, useRef, useState } from 'react'
import Button from '../../../components/ui/Button'
import type { EducationalCenter } from '../types/educational-center'

// Define the delete modal properties.
interface EducationalCenterDeleteModalProps {
  center: EducationalCenter | null
  saving: boolean
  onClose: () => void
  onConfirm: (id: number) => Promise<void>
}

// Confirmation modal for deleting educational centers.
export default function EducationalCenterDeleteModal({
  center,
  saving,
  onClose,
  onConfirm,
}: EducationalCenterDeleteModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [error, setError] = useState('')

  // Synchronize the dialog with the selected center.
  useEffect(() => {
    const dialog = dialogRef.current

    if (!dialog) return

    setError('')

    if (center && !dialog.open) {
      dialog.showModal()
    } else if (!center && dialog.open) {
      dialog.close()
    }
  }, [center])

  // Confirm the deletion through the parent component.
  const handleDelete = async () => {
    if (!center || saving) return

    setError('')

    try {
      await onConfirm(center.id)
      onClose()
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : 'No se pudo eliminar el centro educativo.'
      )
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="delete-center-title"
      aria-describedby="delete-center-description"
      onCancel={(event) => {
        event.preventDefault()

        if (!saving) onClose()
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-control border border-gray-200 bg-white p-6 text-ink shadow-xl backdrop:bg-black/40"
    >
      {/* Confirmation heading */}
      <h2
        id="delete-center-title"
        className="text-xl font-semibold text-ink"
      >
        Eliminar centro educativo
      </h2>

      {/* Display the selected educational center */}
      <div
        id="delete-center-description"
        className="mt-4 flex flex-col gap-3 text-sm text-gray-600"
      >
        <p>
          ¿Estás seguro de que deseas eliminar el centro{' '}
          <strong className="text-ink">
            {center?.name}
          </strong>
          ?
        </p>

        <p>
          Esta acción no se puede deshacer.
        </p>
      </div>

      {/* Display API errors */}
      {error && (
        <p
          role="alert"
          className="mt-4 rounded-control border border-red-200 bg-red-50 p-3 text-sm text-red-700"
        >
          {error}
        </p>
      )}

      {/* Confirmation actions */}
      <div className="mt-6 flex flex-wrap justify-end gap-3 border-t border-gray-200 pt-5">
        <Button
          type="button"
          variant="secondary"
          onClick={onClose}
          disabled={saving}
          autoFocus
        >
          Cancelar
        </Button>

        <Button
          type="button"
          onClick={handleDelete}
          disabled={saving}
          className="bg-red-700 hover:bg-red-800"
        >
          {saving ? 'Eliminando...' : 'Eliminar centro'}
        </Button>
      </div>
    </dialog>
  )
}