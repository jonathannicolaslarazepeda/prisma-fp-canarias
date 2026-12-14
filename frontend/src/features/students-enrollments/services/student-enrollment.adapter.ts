import { studentEnrollmentService } from './student-enrollment.service'

import type {
    StudentEnrollment,
    StudentEnrollmentFormData
} from '../types/student-enrollment'

import type {
    CrudService
} from '../../educational-administration/types/crud'

// Adapt the student enrollment service to the common CRUD contract.
export const studentEnrollmentCrudService: CrudService<
    StudentEnrollment,
    StudentEnrollmentFormData
> = {
    getAll: studentEnrollmentService.getAll,

    create: (data) =>
        studentEnrollmentService.create(
            data.studentId,
            data.programId,
            data.academicYearId,
            data.enrollmentDate,
            data.graduationDate || null,
            data.status.trim()
        ),

    update: (id, data) =>
        studentEnrollmentService.update(
            id,
            data.studentId,
            data.programId,
            data.academicYearId,
            data.enrollmentDate,
            data.graduationDate || null,
            data.status.trim()
        ),

    remove: studentEnrollmentService.remove
}