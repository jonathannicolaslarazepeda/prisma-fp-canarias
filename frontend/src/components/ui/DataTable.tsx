import type { ReactNode } from 'react'

// Define the structure of a table column.
interface TableColumn<T> {
  key: string
  header: string
  render: (row: T) => ReactNode
}

// Define the properties required by the reusable table.
interface DataTableProps<T> {
  columns: TableColumn<T>[]
  data: T[]
  getRowKey: (row: T) => string | number
  emptyMessage?: string
  loading?: boolean
}

// Generic table component for application entities.
export default function DataTable<T>({
  columns,
  data,
  getRowKey,
  emptyMessage = 'No hay registros disponibles.',
  loading = false,
}: DataTableProps<T>) {
  return (
    <div className="overflow-x-auto rounded-control border border-gray-200 bg-white">
      <table className="w-full border-collapse text-left text-sm">

        {/* Render the table column headers. */}
        <thead className="border-b border-gray-200 bg-canvas">
          <tr>
            {columns.map((column) => (
              <th
                key={column.key}
                scope="col"
                className="px-5 py-4 font-semibold text-ink"
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-200">

          {/* Display the loading state. */}
          {loading ? (
            <tr>
              <td
                colSpan={columns.length}
                className="px-5 py-8 text-center text-gray-500"
              >
                Cargando registros...
              </td>
            </tr>

          /* Display a message when no records are available. */
          ) : data.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                className="px-5 py-8 text-center text-gray-500"
              >
                {emptyMessage}
              </td>
            </tr>

          /* Render the available records dynamically. */
          ) : (
            data.map((row) => (
              <tr
                key={getRowKey(row)}
                className="transition-colors hover:bg-canvas"
              >
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className="px-5 py-4 text-ink"
                  >
                    {column.render(row)}
                  </td>
                ))}
              </tr>
            ))
          )}

        </tbody>
      </table>
    </div>
  )
}