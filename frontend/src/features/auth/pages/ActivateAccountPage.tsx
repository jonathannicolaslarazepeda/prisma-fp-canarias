import { useState } from 'react'
import { apiFetch } from '../../../services/api'
import Button from '../../../components/ui/Button'
const field = 'w-full rounded-control border border-gray-300 px-3 py-2 text-sm focus:border-primary focus:outline-none'
export default function ActivateAccountPage() {
  const token = new URLSearchParams(window.location.search).get('token') ?? ''
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)
  const [busy, setBusy] = useState(false)
  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setError('')
    if (password !== confirm) { setError('Las contraseñas no coinciden.'); return }
    setBusy(true)
    try {
      await apiFetch('/auth/activate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token, firstName, lastName, password }) })
      setDone(true)
    } catch (e) { setError(e instanceof Error ? e.message : 'No se pudo activar la cuenta.') }
    finally { setBusy(false) }
  }
  return <main className="flex min-h-screen items-center justify-center bg-canvas px-4 py-10"><section className="w-full max-w-lg rounded-control border border-gray-200 bg-white p-8 shadow-sm">
    <h1 className="text-2xl font-semibold text-ink">Activa tu cuenta</h1>
    {done ? <div className="mt-5"><p className="text-green-800">Tu cuenta está activa. Ya puedes iniciar sesión en PRISMA FP Canarias.</p><a className="mt-4 inline-block font-semibold text-primary underline" href="/">Ir al inicio de sesión</a></div> : <>
      <p className="mt-2 text-sm text-gray-600">Completa tus datos personales y crea una contraseña para acceder.</p>
      {!token && <p className="mt-4 text-sm text-red-700">Falta el token de activación. Comprueba el enlace del correo.</p>}
      {error && <p role="alert" className="mt-4 text-sm text-red-700">{error}</p>}
      <form onSubmit={submit} className="mt-6 grid gap-4">
        <label className="text-sm font-medium">Nombre<input required className={field} value={firstName} onChange={e => setFirstName(e.target.value)} /></label>
        <label className="text-sm font-medium">Apellidos<input required className={field} value={lastName} onChange={e => setLastName(e.target.value)} /></label>
        <label className="text-sm font-medium">Contraseña (mínimo 10 caracteres)<input required minLength={10} type="password" className={field} value={password} onChange={e => setPassword(e.target.value)} /></label>
        <label className="text-sm font-medium">Repetir contraseña<input required type="password" className={field} value={confirm} onChange={e => setConfirm(e.target.value)} /></label>
        <Button type="submit" disabled={!token || busy}>{busy ? 'Activando...' : 'Activar cuenta'}</Button>
      </form>
    </>}
  </section></main>
}
