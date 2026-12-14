import { useCallback, useEffect, useState } from 'react'
import type { CrudEntity, CrudService } from '../types/crud'

// Reusable CRUD state and operations for educational administration.
export function useCrud<
  TEntity extends CrudEntity,
  TFormData
>(service: CrudService<TEntity, TFormData>) {

  const [items, setItems] = useState<TEntity[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  // Load all records from the API.
  const loadItems = useCallback(async () => {
    setLoading(true)
    setError('')

    try {
      const data = await service.getAll()
      setItems(data)
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : 'No se pudieron cargar los registros.'
      )
    } finally {
      setLoading(false)
    }
  }, [service])

  // Load records when the component is mounted.
  useEffect(() => {
    void loadItems()
  }, [loadItems])

  // Create a new record.
  const createItem = async (data: TFormData) => {
    setSaving(true)

    try {
      await service.create(data)
      await loadItems()
    } finally {
      setSaving(false)
    }
  }

  // Update an existing record.
  const updateItem = async (
    id: number,
    data: TFormData
  ) => {
    setSaving(true)

    try {
      await service.update(id, data)
      await loadItems()
    } finally {
      setSaving(false)
    }
  }

  // Remove an existing record.
  const deleteItem = async (id: number) => {
    setSaving(true)

    try {
      await service.remove(id)
      await loadItems()
    } finally {
      setSaving(false)
    }
  }

  return {
    items,
    loading,
    saving,
    error,
    loadItems,
    createItem,
    updateItem,
    deleteItem
  }
}