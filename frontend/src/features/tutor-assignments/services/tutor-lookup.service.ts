import { apiFetch } from '../../../services/api'

export interface TutorLookup {
    id: number
    firstName: string
    lastName: string
}

// Retrieve available tutors for assignment forms.
export const tutorLookupService = {
    getAll: () =>
        apiFetch<TutorLookup[]>('/tutor-assignments/tutors', {
            method: 'GET'
        })
}