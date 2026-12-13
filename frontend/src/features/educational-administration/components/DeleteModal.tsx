import { useState } from 'react'
import Button from '../../../components/ui/Button'
import CrudModal from './CrudModal'

interface DeleteModalProps {
    itemName: string | null
    saving: boolean
    onClose: () => void
    onConfirm: () => Promise<void>
}

// Reusable delete confirmation for educational administration.
export default function DeleteModal({
    itemName,
    saving,
    onClose,
    onConfirm
}: DeleteModalProps) {

    const [error, setError] = useState('')

    // Close the modal and reset previous errors.
    const handleClose = () => {
        if (saving) return

        setError('')
        onClose()
    }

    // Confirm the deletion and handle API errors.
    const handleDelete = async () => {
        if (saving || itemName === null) return

        setError('')

        try {
            await onConfirm()
            onClose()
        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : 'No se pudo eliminar el registro.'
            )
        }
    }

    return (
        <CrudModal
            open={itemName !== null}
            title="Confirmar eliminación"
            onClose={handleClose}
            saving={saving}
        >
            <div className="flex flex-col gap-5">

                <p className="text-sm text-ink">
                    ¿Estás seguro de que quieres eliminar{' '}
                    <strong>{itemName}</strong>?
                </p>

                <p className="text-sm text-gray-600">
                    Esta acción no se puede deshacer.
                </p>

                {error && (
                    <p
                        role="alert"
                        className="rounded-control bg-red-50 p-3 text-sm text-red-700"
                    >
                        {error}
                    </p>
                )}

                <div className="flex flex-wrap justify-end gap-3">

                    <Button
                        variant="secondary"
                        onClick={handleClose}
                        disabled={saving}
                    >
                        Cancelar
                    </Button>

                    <button
                        type="button"
                        onClick={handleDelete}
                        disabled={saving}
                        className="min-h-11 rounded-control bg-red-700 px-5 text-sm font-semibold text-white transition-colors hover:bg-red-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {saving ? 'Eliminando...' : 'Eliminar'}
                    </button>

                </div>

            </div>
        </CrudModal>
    )
}