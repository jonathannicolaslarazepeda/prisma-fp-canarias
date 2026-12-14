import { useState } from 'react'
import type { ReactNode } from 'react'

import Button from '../../../components/ui/Button'
import { Input } from '../../../components/ui/Input'
import DataTable from '../../../components/ui/DataTable'
import PageHeader from '../../../components/layout/PageHeader'

import CrudModal from './CrudModal'
import CrudActions from './CrudActions'
import CrudForm from './CrudForm'
import DeleteModal from './DeleteModal'

import { useCrud } from '../hooks/useCrud'
import type { CrudEntity, CrudService } from '../types/crud'

interface CrudColumn<TEntity> {
    key: string
    header: string
    render: (item: TEntity) => ReactNode
}

interface CrudPageProps<
    TEntity extends CrudEntity,
    TFormData
> {
    title: string
    description: string
    entityLabel: string

    service: CrudService<TEntity, TFormData>
    columns: CrudColumn<TEntity>[]

    initialValues: TFormData
    toFormData: (item: TEntity) => TFormData
    getItemName: (item: TEntity) => string
    matchesSearch: (item: TEntity, search: string) => boolean

    renderFields: (
        values: TFormData,
        onChange: (values: TFormData) => void,
        disabled: boolean
    ) => ReactNode

    validate?: (data: TFormData) => string | null

    canCreate?: boolean
    canEdit?: (item: TEntity) => boolean
    canDelete?: (item: TEntity) => boolean
}

// Reusable CRUD page for educational administration entities.
export default function CrudPage<
    TEntity extends CrudEntity,
    TFormData
>({
    title,
    description,
    entityLabel,
    service,
    columns,
    initialValues,
    toFormData,
    getItemName,
    matchesSearch,
    renderFields,
    validate,
    canCreate = false,
    canEdit = () => false,
    canDelete = () => false
}: CrudPageProps<TEntity, TFormData>) {

    const {
        items,
        loading,
        saving,
        error,
        loadItems,
        createItem,
        updateItem,
        deleteItem
    } = useCrud(service)

    const [search, setSearch] = useState('')
    const [formOpen, setFormOpen] = useState(false)

    const [selectedItem, setSelectedItem] =
        useState<TEntity | null>(null)

    const [itemToDelete, setItemToDelete] =
        useState<TEntity | null>(null)

    // Filter records using the entity-specific search function.
    const normalizedSearch = search.trim().toLowerCase()

    const filteredItems = items.filter((item) =>
        matchesSearch(item, normalizedSearch)
    )

    // Open the creation form.
    const handleCreate = () => {
        if (!canCreate || saving) return

        setSelectedItem(null)
        setFormOpen(true)
    }

    // Open the editing form.
    const handleEdit = (item: TEntity) => {
        if (!canEdit(item) || saving) return

        setSelectedItem(item)
        setFormOpen(true)
    }

    // Close the form and reset the selected record.
    const handleCloseForm = () => {
        setFormOpen(false)
        setSelectedItem(null)
    }

    // Create or update the selected record.
    const handleSubmit = async (data: TFormData) => {
        if (selectedItem) {
            if (!canEdit(selectedItem)) {
                throw new Error('No tienes permiso para editar este registro.')
            }

            await updateItem(selectedItem.id, data)
        } else {
            if (!canCreate) {
                throw new Error('No tienes permiso para crear registros.')
            }

            await createItem(data)
        }

        handleCloseForm()
    }

    // Open the delete confirmation.
    const handleDelete = (item: TEntity) => {
        if (!canDelete(item) || saving) return

        setItemToDelete(item)
    }

    // Delete the selected record.
    const handleConfirmDelete = async () => {
        if (!itemToDelete) return

        if (!canDelete(itemToDelete)) {
            throw new Error('No tienes permiso para eliminar este registro.')
        }

        await deleteItem(itemToDelete.id)
    }

    // Add reusable actions to the entity-specific columns.
    const tableColumns: CrudColumn<TEntity>[] = [
        ...columns,
        {
            key: 'actions',
            header: 'Acciones',
            render: (item) => (
                <CrudActions
                    itemName={getItemName(item)}
                    onEdit={() => handleEdit(item)}
                    onDelete={() => handleDelete(item)}
                    canEdit={canEdit(item)}
                    canDelete={canDelete(item)}
                    disabled={saving || loading}
                />
            )
        }
    ]

    return (
        <section className="flex flex-col gap-6">

            <PageHeader
                title={title}
                description={description}
                actions={
                    canCreate && (
                        <Button
                            onClick={handleCreate}
                            disabled={loading || saving}
                        >
                            + Añadir {entityLabel}
                        </Button>
                    )
                }
            />

            {error && (
                <div
                    role="alert"
                    className="flex flex-wrap items-center justify-between gap-3 rounded-control border border-red-200 bg-red-50 p-4"
                >
                    <p className="text-sm text-red-700">
                        {error}
                    </p>

                    <Button
                        variant="secondary"
                        onClick={() => void loadItems()}
                        disabled={loading || saving}
                    >
                        Reintentar
                    </Button>
                </div>
            )}

            <div className="rounded-control border border-gray-200 bg-white p-5">
                <Input
                    label="Buscar registros"
                    type="search"
                    value={search}
                    onChange={(event) =>
                        setSearch(event.target.value)
                    }
                    placeholder="Introduce un término de búsqueda"
                />
            </div>

            <p className="text-sm text-gray-600">
                {filteredItems.length} registros encontrados
            </p>

            <DataTable
                columns={tableColumns}
                data={filteredItems}
                getRowKey={(item) => item.id}
                loading={loading}
                emptyMessage="No se encontraron registros."
            />

            <CrudModal
                open={formOpen}
                title={
                    selectedItem
                        ? `Editar ${entityLabel}`
                        : `Alta de ${entityLabel}`
                }
                onClose={handleCloseForm}
                saving={saving}
            >
                <CrudForm
                    key={selectedItem?.id ?? 'new'}
                    initialValues={
                        selectedItem
                            ? toFormData(selectedItem)
                            : initialValues
                    }
                    renderFields={renderFields}
                    onSubmit={handleSubmit}
                    onCancel={handleCloseForm}
                    validate={validate}
                    saving={saving}
                    submitLabel={
                        selectedItem
                            ? 'Guardar cambios'
                            : `Guardar ${entityLabel}`
                    }
                />
            </CrudModal>

            {itemToDelete && (
                <DeleteModal
                    itemName={getItemName(itemToDelete)}
                    saving={saving}
                    onClose={() => setItemToDelete(null)}
                    onConfirm={handleConfirmDelete}
                />
            )}

        </section>
    )
}