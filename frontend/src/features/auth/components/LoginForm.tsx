import { useState } from 'react'
import type { FormEvent } from 'react'
import Button from '../../../components/ui/Button'
import { Input } from '../../../components/ui/Input'

// Define the authentication callback.
interface LoginFormProps {
  onLogin: (email: string, password: string) => Promise<unknown>
}

// Login form for authorized application users.
export default function LoginForm({ onLogin }: LoginFormProps) {
  // Manage form fields and submission state.
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Submit credentials to the authentication service.
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (loading) return

    setError('')
    setLoading(true)

    try {
      await onLogin(email.trim(), password)
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : 'No se pudo iniciar sesión.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="flex flex-col gap-6">

      {/* Form heading */}
      <div className="flex flex-col gap-2">
        <h2 className="text-3xl font-semibold text-ink">
          Iniciar sesión
        </h2>

        <p className="text-sm text-gray-600">
          Introduce tus credenciales para acceder a la plataforma.
        </p>
      </div>

      {/* Authentication form */}
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-5"
      >

        {/* Email field */}
        <Input
          label="Correo electrónico"
          type="email"
          name="email"
          placeholder="usuario@ejemplo.es"
          autoComplete="username"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          disabled={loading}
          required
        />

        {/* Password field */}
        <Input
          label="Contraseña"
          type={showPassword ? 'text' : 'password'}
          name="password"
          placeholder="Introduce tu contraseña"
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          disabled={loading}
          required
        />

        {/* Password visibility control */}
        <label className="flex items-center gap-2 text-sm text-ink">
          <input
            type="checkbox"
            checked={showPassword}
            onChange={(event) =>
              setShowPassword(event.target.checked)
            }
            className="accent-primary"
          />

          Mostrar contraseña
        </label>

        {/* Authentication error */}
        {error && (
          <p
            role="alert"
            className="rounded-control border border-red-200 bg-red-50 p-3 text-sm text-red-700"
          >
            {error}
          </p>
        )}

        {/* Submit button */}
        <Button
          type="submit"
          disabled={loading}
          className="w-full"
        >
          {loading ? 'Iniciando sesión...' : 'Iniciar sesión'}
        </Button>

      </form>

      {/* Privacy information */}
      <p className="text-xs leading-relaxed text-gray-500">
        El acceso a esta plataforma está restringido
        a usuarios autorizados.
      </p>

    </section>
  )
}