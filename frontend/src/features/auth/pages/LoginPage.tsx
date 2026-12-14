import Header from '../../../components/layout/Header'
import Footer from '../../../components/layout/Footer'
import LoginInfo from '../components/LoginInfo'
import LoginForm from '../components/LoginForm'

// Define the authentication callback.
interface LoginPageProps {
  onLogin: (email: string, password: string) => Promise<unknown>
}

// Public authentication page.
export default function LoginPage({ onLogin }: LoginPageProps) {
  return (
    <div className="flex min-h-screen flex-col bg-canvas">

      {/* Public application header */}
      <Header />

      {/* Main authentication content */}
      <main className="mx-auto flex w-full max-w-7xl flex-1 items-center px-6 py-10">

        <div className="grid w-full grid-cols-1 items-stretch gap-8 lg:grid-cols-2">

          {/* Application information panel */}
          <LoginInfo />

          {/* Authentication panel */}
          <div className="flex flex-col justify-center rounded-control border border-gray-200 bg-white p-8 lg:p-12">
            <LoginForm onLogin={onLogin} />
          </div>

        </div>

      </main>

      {/* Shared application footer */}
      <Footer />

    </div>
  )
}