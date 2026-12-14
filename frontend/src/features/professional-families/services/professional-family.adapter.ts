import { professionalFamilyService } from './professional-family.service'

import type {
    ProfessionalFamily,
    ProfessionalFamilyFormData
} from '../types/professional-family'

import type { CrudService } from '../../educational-administration/types/crud'

// Adapt the professional family service to the common CRUD contract.
export const professionalFamilyCrudService: CrudService<
    ProfessionalFamily,
    ProfessionalFamilyFormData
> = {
    getAll: professionalFamilyService.getAll,

    create: (data) =>
        professionalFamilyService.create(
            data.name.trim(),
            data.code.trim(),
            data.description?.trim() || null
        ),

    update: (id, data) =>
        professionalFamilyService.update(
            id,
            data.name.trim(),
            data.code.trim(),
            data.description?.trim() || null
        ),

    remove: professionalFamilyService.remove
}