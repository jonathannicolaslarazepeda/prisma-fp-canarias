import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'

interface CrudModalProps {
  open: boolean
  title: string
  description?: string
  children: ReactNode
  onClose: () => void
  saving?: boolean
}

// Reusable modal for educational administration operations.
export default function CrudModal({
  open,
  title,
  description,
  children,
  onClose,
  saving = false
}: CrudModalProps) {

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

  return (
    <dialog
      ref={dialogRef}
      aria-label={title}
      onCancel={(event) => {
        event.preventDefault()

        if (!saving) {
          onClose()
        }
      }}
      className="
                m-auto
                max-h-[90vh]
                w-[calc(100%-2rem)]
                max-w-3xl
                overflow-y-auto
                rounded-control
                border
                border-gray-200
                bg-white
                p-0
                text-ink
                shadow-xl
                backdrop:bg-black/40
            "
    >
      {open && (
        <>
          <header className="border-b border-gray-200 px-6 py-5">
            <h2 className="text-xl font-semibold">
              {title}
            </h2>

            {description && (
              <p className="mt-2 text-sm text-gray-600">
                {description}
              </p>
            )}
          </header>

          <div className="p-6">
            {children}
          </div>
        </>
      )}
    </dialog>
  )
}