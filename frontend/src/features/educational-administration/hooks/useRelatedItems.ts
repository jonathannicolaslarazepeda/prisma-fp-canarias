import { useEffect, useState } from 'react'

// Load related entities for administration forms.
export function useRelatedItems<T>(
    getAll: () => Promise<T[]>
) {
    const [items, setItems] = useState<T[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        let cancelled = false

        const loadItems = async () => {
            setLoading(true)
            setError('')

            try {
                const data = await getAll()

                if (!cancelled) {
                    setItems(data)
                }
            } catch (error) {
                if (!cancelled) {
                    setError(
                        error instanceof Error
                            ? error.message
                            : 'No se pudieron cargar los registros relacionados.'
                    )
                }
            } finally {
                if (!cancelled) {
                    setLoading(false)
                }
            }
        }

        void loadItems()

        return () => {
            cancelled = true
        }
    }, [getAll])

    return { items, loading, error }
}