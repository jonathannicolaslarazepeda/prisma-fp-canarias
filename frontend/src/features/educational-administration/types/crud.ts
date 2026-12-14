// Base interface for entities with a numeric identifier.
export interface CrudEntity {
  id: number
}

// Common contract for educational administration CRUD operations.
export interface CrudService<
  TEntity extends CrudEntity,
  TFormData
> {
  getAll: () => Promise<TEntity[]>

  create: (data: TFormData) => Promise<TEntity>

  update: (
    id: number,
    data: TFormData
  ) => Promise<TEntity>

  remove: (id: number) => Promise<void>
}