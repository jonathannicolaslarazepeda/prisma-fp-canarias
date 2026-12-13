import { tutorAssignmentService } from './tutor-assignment.service'

import type {
  TutorAssignment,
  TutorAssignmentFormData
} from '../types/tutor-assignment'

import type {
  CrudService
} from '../../educational-administration/types/crud'

// Adapt the tutor assignment service to the common CRUD contract.
export const tutorAssignmentCrudService: CrudService<
  TutorAssignment,
  TutorAssignmentFormData
> = {
  getAll: tutorAssignmentService.getAll,

  create: (data) =>
    tutorAssignmentService.create(
      data.tutorId,
      data.programId,
      data.academicYearId,
      data.assignedAt || undefined
    ),

  update: (id, data) =>
    tutorAssignmentService.update(
      id,
      data.tutorId,
      data.programId,
      data.academicYearId,
      data.assignedAt
        ? new Date(data.assignedAt).toISOString()
        : undefined
    ),

  remove: tutorAssignmentService.remove
}