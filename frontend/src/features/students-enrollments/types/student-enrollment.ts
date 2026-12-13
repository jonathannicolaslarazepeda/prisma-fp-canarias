import type {
    StudentEnrollment
} from '../services/student-enrollment.service'

export type { StudentEnrollment }

export type StudentEnrollmentFormData = Omit<StudentEnrollment, 'id'>