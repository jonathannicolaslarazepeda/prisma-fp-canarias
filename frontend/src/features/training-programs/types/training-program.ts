import type { TrainingProgram } from '../services/training-program.service'

export type { TrainingProgram }

export type TrainingProgramFormData = Omit<TrainingProgram, 'id'>