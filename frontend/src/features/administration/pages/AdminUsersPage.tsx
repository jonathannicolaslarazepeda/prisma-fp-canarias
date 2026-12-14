import { useEffect, useMemo, useState } from 'react'
import PageHeader from '../../../components/layout/PageHeader'
import Button from '../../../components/ui/Button'
import DataTable from '../../../components/ui/DataTable'
import { apiFetch } from '../../../services/api'

type Role = { id: number; name: string }
type User = {
  id: number; email: string; firstName: string | null; lastName: string | null;
  isActive: boolean; roles?: Role[]; createdAt: string
}
const inputClass = 'w-full rounded-control border border-gray-300 bg-white px-3 py-2 text-sm text-ink focus:border-primary focus:outline-none'

export default function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>([])
  const [roles, setRoles] = useState<Role[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [search, setSearch] = useState('')
  const [email, setEmail] = useState('')
  const [roleId, setRoleId] = useState('')
  const [creating, setCreating] = useState(false)
  const [editing, setEditing] = useState<User | null>(null)
  const [editData, setEditData] = useState({ email: '', firstName: '', lastName: '', roleId: '' })

  const load = async () => {
    setLoading(true); setError('')
    try {
      const [userData, roleData] = await Promise.all([
        apiFetch<User[]>('/users'), apiFetch<Role[]>('/roles')
      ])
      setUsers(userData); setRoles(roleData)
    } catch (e) { setError(e instanceof Error ? e.message : 'No se pudieron cargar las cuentas.') }
    finally { setLoading(false) }
  }
  useEffect(() => { void load() }, [])

  const filtered = useMemo(() => users.filter(user =>
    [user.email, user.firstName ?? '', user.lastName ?? '', ...(user.roles ?? []).map(r => r.name)]
      .join(' ').toLowerCase().includes(search.toLowerCase())
  ), [users, search])

  const invite = async (event: React.FormEvent) => {
    event.preventDefault(); setCreating(true); setError(''); setNotice('')
    try {
      await apiFetch('/users', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, ...(roleId ? { roleId: Number(roleId) } : {}) })
      })
      setEmail(''); setRoleId(''); setNotice('Invitación enviada. El usuario recibirá un enlace para completar su perfil y activar la cuenta.')
      await load()
    } catch (e) { setError(e instanceof Error ? e.message : 'No se pudo crear la invitación.') }
    finally { setCreating(false) }
  }

  const saveEdit = async (event: React.FormEvent) => {
    event.preventDefault()
    if (!editing) return
    setError(''); setNotice('')
    try {
      await apiFetch(`/users/${editing.id}`, {
        method: 'PUT', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: editData.email, firstName: editData.firstName, lastName: editData.lastName,
          ...(editData.roleId ? { roleId: Number(editData.roleId) } : {})
        })
      })
      setEditing(null); setNotice('Los datos de la cuenta se han actualizado.'); await load()
    } catch (e) { setError(e instanceof Error ? e.message : 'No se pudo actualizar la cuenta.') }
  }

  const toggle = async (user: User) => {
    const action = user.isActive ? 'desactivar' : 'reactivar'
    if (!window.confirm(`¿Seguro que quieres ${action} la cuenta de ${user.email}?`)) return
    setError(''); setNotice('')
    try {
      await apiFetch(`/users/${user.id}/status`, {
        method: 'PATCH', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isActive: !user.isActive })
      })
      setNotice(`Cuenta ${user.isActive ? 'desactivada' : 'reactivada'} correctamente.`); await load()
    } catch (e) { setError(e instanceof Error ? e.message : 'No se pudo cambiar el estado.') }
  }

  return <div className="flex flex-col gap-6">
    <PageHeader title="Administración de usuarios" description="Crea cuentas mediante invitación, gestiona perfiles y controla el acceso a PRISMA FP Canarias." />
    {error && <p role="alert" className="rounded-control bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
    {notice && <p role="status" className="rounded-control bg-green-50 px-4 py-3 text-sm text-green-800">{notice}</p>}

    <section className="rounded-control border border-gray-200 bg-white p-5">
      <h2 className="text-lg font-semibold text-ink">Invitar a un usuario</h2>
      <p className="mt-1 text-sm text-gray-600">Solo necesitas su correo electrónico. Recibirá un enlace para introducir sus datos y crear su contraseña.</p>
      <form onSubmit={invite} className="mt-4 grid gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,220px)_auto]">
        <label className="text-sm font-medium text-ink">Correo electrónico
          <input required type="email" value={email} onChange={e => setEmail(e.target.value)} className={inputClass} placeholder="usuario@centro.es" />
        </label>
        <label className="text-sm font-medium text-ink">Rol inicial
          <select value={roleId} onChange={e => setRoleId(e.target.value)} className={inputClass}>
            <option value="">Usuario (por defecto)</option>
            {roles.map(role => <option key={role.id} value={role.id}>{role.name}</option>)}
          </select>
        </label>
        <div className="flex items-end"><Button type="submit" disabled={creating}>{creating ? 'Enviando...' : 'Enviar invitación'}</Button></div>
      </form>
    </section>

    <section className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div><h2 className="text-lg font-semibold text-ink">Cuentas registradas</h2><p className="text-sm text-gray-600">{users.length} cuentas en el sistema</p></div>
        <input aria-label="Buscar usuarios" value={search} onChange={e => setSearch(e.target.value)} className={`${inputClass} max-w-sm`} placeholder="Buscar por nombre, correo o rol..." />
      </div>
      <DataTable<User> loading={loading} data={filtered} getRowKey={u => u.id} emptyMessage="No hay cuentas que coincidan con la búsqueda." columns={[
        { key: 'user', header: 'Usuario', render: u => <div><p className="font-semibold">{[u.firstName, u.lastName].filter(Boolean).join(' ') || 'Perfil pendiente'}</p><p className="text-xs text-gray-500">{u.email}</p></div> },
        { key: 'role', header: 'Rol', render: u => (u.roles ?? []).map(r => r.name).join(', ') || 'Sin rol' },
        { key: 'status', header: 'Estado', render: u => <span className={`rounded-full px-3 py-1 text-xs font-medium ${u.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-700'}`}>{u.isActive ? 'Activa' : (u.firstName ? 'Desactivada' : 'Pendiente de activación')}</span> },
        { key: 'actions', header: 'Acciones', render: u => <div className="flex flex-wrap gap-2">
          <button className="font-semibold text-primary hover:underline" onClick={() => { setEditing(u); setEditData({ email: u.email, firstName: u.firstName ?? '', lastName: u.lastName ?? '', roleId: String(u.roles?.[0]?.id ?? '') }) }}>Editar</button>
          {u.firstName && <button className="font-semibold text-primary hover:underline" onClick={() => void toggle(u)}>{u.isActive ? 'Desactivar' : 'Reactivar'}</button>}
        </div> }
      ]} />
    </section>

    {editing && <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" role="dialog" aria-modal="true" aria-labelledby="edit-user-title">
      <form onSubmit={saveEdit} className="w-full max-w-lg rounded-control bg-white p-6 shadow-xl">
        <h2 id="edit-user-title" className="text-xl font-semibold">Editar cuenta</h2>
        <div className="mt-4 grid gap-3">
          <label className="text-sm font-medium">Correo electrónico<input required type="email" className={inputClass} value={editData.email} onChange={e => setEditData({ ...editData, email: e.target.value })} /></label>
          <label className="text-sm font-medium">Nombre<input className={inputClass} value={editData.firstName} onChange={e => setEditData({ ...editData, firstName: e.target.value })} /></label>
          <label className="text-sm font-medium">Apellidos<input className={inputClass} value={editData.lastName} onChange={e => setEditData({ ...editData, lastName: e.target.value })} /></label>
          <label className="text-sm font-medium">Rol<select className={inputClass} value={editData.roleId} onChange={e => setEditData({ ...editData, roleId: e.target.value })}><option value="">Mantener rol actual</option>{roles.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}</select></label>
        </div>
        <div className="mt-6 flex justify-end gap-3"><Button type="button" variant="secondary" onClick={() => setEditing(null)}>Cancelar</Button><Button type="submit">Guardar cambios</Button></div>
      </form>
    </div>}
  </div>
}
