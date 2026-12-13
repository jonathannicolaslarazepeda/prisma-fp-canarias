import type { ReactNode } from 'react'

// Define the content available in a page header.
interface PageHeaderProps {
  title: string
  description?: string
  actions?: ReactNode
}

// Reusable header for administration pages.
export default function PageHeader({
  title,
  description,
  actions,
}: PageHeaderProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">

      {/* Page title and optional description */}
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold text-ink">
          {title}
        </h1>

        {description && (
          <p className="text-sm text-gray-600">
            {description}
          </p>
        )}
      </div>

      {/* Optional page actions */}
      {actions && (
        <div className="flex items-center gap-3">
          {actions}
        </div>
      )}

    </div>
  )
}