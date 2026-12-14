import type { ProfessionalFamily } from '../services/professional-family.service'

export type { ProfessionalFamily }

export type ProfessionalFamilyFormData = Omit<ProfessionalFamily, 'id'>