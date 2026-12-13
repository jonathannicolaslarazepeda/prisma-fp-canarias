import type { AcademicYear } from '../services/academic-year.service'

export type { AcademicYear }

export type AcademicYearFormData = Omit<AcademicYear, 'id'>