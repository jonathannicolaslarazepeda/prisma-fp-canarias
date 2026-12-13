import { educationalCenterService } from './educational-center.service'

import type {
    EducationalCenter,
    EducationalCenterFormData
} from '../types/educational-center'

import type {
    CrudService
} from '../../educational-administration/types/crud'

// Adapt the educational center service to the common CRUD contract.
export const educationalCenterCrudService: CrudService<
    EducationalCenter,
    EducationalCenterFormData
> = {

    getAll: educationalCenterService.getAll,

    create: (data) =>
        educationalCenterService.create(
            data.name,
            data.code,
            data.logoUrl,
            data.address,
            data.isActive
        ),

    update: (id, data) =>
        educationalCenterService.update(
            id,
            data.name,
            data.code,
            data.logoUrl,
            data.address,
            data.isActive
        ),

    remove: educationalCenterService.remove
}