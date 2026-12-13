import { useEffect, useState } from 'react'
import {
  getSession,
  SESSION_EVENT,
  clearSession,
} from '../../../services/session'
import { authService } from '../services/auth.service'

// Custom hook for managing application authentication.
export function useAuth() {
  const [session, setSession] = useState(getSession)

  // Synchronize authentication state with session storage.
  useEffect(() => {
    const handleSessionChange = () => {
      setSession(getSession())
    }

    window.addEventListener(
      SESSION_EVENT,
      handleSessionChange
    )

    // Remove the event listener when the component unmounts.
    return () => {
      window.removeEventListener(
        SESSION_EVENT,
        handleSessionChange
      )
    }
  }, [])

  // Automatically clear the session when the token expires.
  useEffect(() => {
    if (!session) return

    const timeout = window.setTimeout(
      clearSession,
      Math.max(0, session.expiresAt - Date.now())
    )

    return () => window.clearTimeout(timeout)
  }, [session])

  // Authenticate the user through the backend.
  const login = async (email: string, password: string) => {
    return authService.login(email, password)
  }

  // Remove the current user session.
  const logout = () => {
    authService.logout()
  }

  return {
    session,
    isAuthenticated: session !== null,
    login,
    logout,
  }
}