import { useState } from 'react'
import { Input } from '../../../components/ui/Input'
import Select from '../../../components/ui/Select'
import DataTable from '../../../components/ui/DataTable'
import EducationalCenterRow from './educational-center.row'
import type { EducationalCenter } from '../types/educational-center'

// Define the educational center list properties.
interface EducationalCenterListProps {
  centers: EducationalCenter[]
  loading: boolean
  saving: boolean
  onEdit: (center: EducationalCenter) => void
  onDelete: (center: EducationalCenter) => void
}

// Display and filter educational centers.
export default function EducationalCenterList({
  centers,
  loading,
  saving,
  onEdit,
  onDelete,
}: EducationalCenterListProps) {

  // Manage search and status filters.
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('all')

  // Filter educational centers by text and status.
  const filteredCenters = centers.filter((center) => {
    const query = search.trim().toLowerCase()

    const matchesSearch =
      center.name.toLowerCase().includes(query) ||
      center.code.toLowerCase().includes(query) ||
      center.address.toLowerCase().includes(query)

    const matchesStatus =
      status === 'all' ||
      (status === 'active' && center.isActive) ||
      (status === 'inactive' && !center.isActive)

    return matchesSearch && matchesStatus
  })

  return (
    <section className="flex flex-col gap-6">

      {/* Search and filter controls */}
      <div className="grid grid-cols-1 gap-4 rounded-control border border-gray-200 bg-white p-5 md:grid-cols-3">

        <div className="md:col-span-2">
          <Input
            label="Buscar centro educativo"
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Buscar por nombre, código o dirección..."
          />
        </div>

        <Select
          label="Estado"
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          options={[
            { value: 'all', label: 'Todos los estados' },
            { value: 'active', label: 'Activo' },
            { value: 'inactive', label: 'Inactivo' },
          ]}
        />

      </div>

      {/* Display the number of matching records */}
      {!loading && (
        <p className="text-sm text-gray-600">
          Mostrando {filteredCenters.length} de {centers.length}{' '}
          centros educativos.
        </p>
      )}

      {/* Educational center data table */}
      <DataTable<EducationalCenter>
        data={filteredCenters}
        loading={loading}
        getRowKey={(center) => center.id}
        emptyMessage="No se encontraron centros educativos."
        columns={[
          {
            key: 'code',
            header: 'Código',
            render: (center) => center.code,
          },
          {
            key: 'name',
            header: 'Nombre del centro',
            render: (center) => (
              <span className="font-semibold">
                {center.name}
              </span>
            ),
          },
          {
            key: 'address',
            header: 'Dirección',
            render: (center) => center.address || '—',
          },
          {
            key: 'isActive',
            header: 'Estado',
            render: (center) => (
              <span
                className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                  center.isActive
                    ? 'bg-primary/10 text-primary'
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {center.isActive ? 'Activo' : 'Inactivo'}
              </span>
            ),
          },
          {
            key: 'actions',
            header: 'Acciones',
            render: (center) => (
              <EducationalCenterRow
                center={center}
                onEdit={onEdit}
                onDelete={onDelete}
                disabled={saving}
              />
            ),
          },
        ]}
      />

    </section>
  )
}