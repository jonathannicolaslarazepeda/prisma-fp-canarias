import { academicYearService } from './academic-year.service'
import type { AcademicYear, AcademicYearFormData } from '../types/academic-year'
import type { CrudService } from '../../educational-administration/types/crud'

// Adapt the academic year service to the common CRUD contract.
export const academicYearCrudService: CrudService<
    AcademicYear,
    AcademicYearFormData
> = {
    getAll: academicYearService.getAll,

    create: (data) =>
        academicYearService.create(
            data.name.trim(),
            data.startDate,
            data.endDate,
            data.isActive
        ),

    update: (id, data) =>
        academicYearService.update(
            id,
            data.name.trim(),
            data.startDate,
            data.endDate,
            data.isActive
        ),

    remove: academicYearService.remove
}