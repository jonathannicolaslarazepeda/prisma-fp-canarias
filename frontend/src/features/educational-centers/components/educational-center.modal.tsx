import { useEffect, useRef } from 'react'
import EducationalCenterForm from './educational-center.form'
import type {
  EducationalCenter,
  EducationalCenterFormData,
} from '../types/educational-center'

// Define the educational center modal properties.
interface EducationalCenterModalProps {
  open: boolean
  center?: EducationalCenter
  saving: boolean
  onClose: () => void
  onSubmit: (data: EducationalCenterFormData) => Promise<void>
}

// Modal for creating and editing educational centers.
export default function EducationalCenterModal({
  open,
  center,
  saving,
  onClose,
  onSubmit,
}: EducationalCenterModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  // Synchronize the native dialog with the open state.
  useEffect(() => {
    const dialog = dialogRef.current

    if (!dialog) return

    if (open && !dialog.open) {
      dialog.showModal()
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  // Save the educational center and close the modal.
  const handleSubmit = async (
    data: EducationalCenterFormData
  ) => {
    await onSubmit(data)
    onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="educational-center-modal-title"
      onCancel={(event) => {
        event.preventDefault()

        if (!saving) onClose()
      }}
      className="m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto rounded-control border border-gray-200 bg-white p-0 text-ink shadow-xl backdrop:bg-black/40"
    >
      {/* Modal heading */}
      <header className="border-b border-gray-200 px-6 py-5">
        <h2
          id="educational-center-modal-title"
          className="text-xl font-semibold text-ink"
        >
          {center
            ? 'Editar centro educativo'
            : 'Alta de centro educativo'}
        </h2>

        <p className="mt-2 text-sm text-gray-600">
          {center
            ? 'Modifica los datos del centro educativo.'
            : 'Introduce los datos del nuevo centro educativo.'}
        </p>
      </header>

      {/* Mount the form only while the modal is open. */}
      <div className="p-6">
        {open && (
          <EducationalCenterForm
            key={center?.id ?? 'new'}
            center={center}
            saving={saving}
            onSubmit={handleSubmit}
            onCancel={onClose}
          />
        )}
      </div>
    </dialog>
  )
}