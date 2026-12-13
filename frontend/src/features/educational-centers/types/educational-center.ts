// Reuse the educational center entity defined in the service.
import type { EducationalCenter } from '../services/educational-center.service'

export type { EducationalCenter }

// Define the editable fields of an educational center.
export type EducationalCenterFormData = Omit<EducationalCenter, 'id'>