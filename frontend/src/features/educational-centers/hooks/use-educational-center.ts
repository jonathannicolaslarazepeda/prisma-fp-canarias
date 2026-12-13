import { useCallback, useEffect, useState } from 'react'
import { educationalCenterService } from '../services/educational-center.service'
import type {
  EducationalCenter,
  EducationalCenterFormData,
} from '../types/educational-center'

// Custom hook for managing educational centers.
export function useEducationalCenter() {
  // Manage educational centers and request states.
  const [centers, setCenters] = useState<EducationalCenter[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  // Retrieve all educational centers from the API.
  const loadCenters = useCallback(async () => {
    setLoading(true)
    setError('')

    try {
      const data = await educationalCenterService.getAll()
      setCenters(data)
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : 'No se pudieron cargar los centros educativos.'
      )
    } finally {
      setLoading(false)
    }
  }, [])

  // Load educational centers when the component mounts.
  useEffect(() => {
    void loadCenters()
  }, [loadCenters])

  // Create a new educational center.
  const createCenter = async (data: EducationalCenterFormData) => {
    setSaving(true)

    try {
      await educationalCenterService.create(
        data.name,
        data.code,
        data.logoUrl,
        data.address,
        data.isActive
      )

      await loadCenters()
    } finally {
      setSaving(false)
    }
  }

  // Update an existing educational center.
  const updateCenter = async (
    id: number,
    data: EducationalCenterFormData
  ) => {
    setSaving(true)

    try {
      await educationalCenterService.update(
        id,
        data.name,
        data.code,
        data.logoUrl,
        data.address,
        data.isActive
      )

      await loadCenters()
    } finally {
      setSaving(false)
    }
  }

  // Delete an existing educational center.
  const deleteCenter = async (id: number) => {
    setSaving(true)

    try {
      await educationalCenterService.remove(id)
      await loadCenters()
    } finally {
      setSaving(false)
    }
  }

  // Expose state and operations to the feature components.
  return {
    centers,
    loading,
    saving,
    error,
    loadCenters,
    createCenter,
    updateCenter,
    deleteCenter,
  }
}