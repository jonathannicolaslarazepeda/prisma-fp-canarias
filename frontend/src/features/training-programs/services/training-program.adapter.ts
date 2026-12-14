import { trainingProgramService } from './training-program.service'

import type {
    TrainingProgram,
    TrainingProgramFormData
} from '../types/training-program'

import type { CrudService } from '../../educational-administration/types/crud'

// Adapt the training program service to the common CRUD contract.
export const trainingProgramCrudService: CrudService<
    TrainingProgram,
    TrainingProgramFormData
> = {
    getAll: trainingProgramService.getAll,

    create: (data) =>
        trainingProgramService.create(
            data.familyId,
            data.centerId,
            data.name.trim(),
            data.code.trim(),
            data.level.trim(),
            data.isActive
        ),

    update: (id, data) =>
        trainingProgramService.update(
            id,
            data.familyId,
            data.centerId,
            data.name.trim(),
            data.code.trim(),
            data.level.trim(),
            data.isActive
        ),

    remove: trainingProgramService.remove
}