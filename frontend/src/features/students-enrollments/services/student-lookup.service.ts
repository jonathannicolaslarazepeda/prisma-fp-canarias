import { apiFetch } from '../../../services/api'

export interface StudentLookup {
    id: number
    firstName: string
    lastName: string
}

// Retrieve student references for enrollment forms.
export const studentLookupService = {
    getAll: async (): Promise<StudentLookup[]> => {
        const students = await apiFetch<StudentLookup[]>('/students', {
            method: 'GET'
        })

        return students.map(({ id, firstName, lastName }) => ({
            id,
            firstName,
            lastName
        }))
    }
}