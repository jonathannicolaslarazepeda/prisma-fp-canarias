import type {
    TutorAssignment
} from '../services/tutor-assignment.service'

export type { TutorAssignment }

export type TutorAssignmentFormData = Omit<TutorAssignment, 'id'>