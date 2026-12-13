// Informational panel displayed on the login page.
export default function LoginInfo() {
  return (
    <section className="flex flex-col justify-center gap-8 rounded-control bg-primary/10 p-10">

      {/* Application identity */}
      <p className="text-sm font-semibold tracking-wider text-primary">
        PRISMA FP CANARIAS
      </p>

      {/* Main application description */}
      <div className="flex flex-col gap-4">
        <h1 className="text-4xl font-semibold leading-tight text-ink">
          Seguimiento del alumnado de FP.
        </h1>

        <p className="leading-relaxed text-ink">
          Plataforma para la gestión y el seguimiento
          del alumnado de Formación Profesional.
        </p>
      </div>

      {/* Decorative separator */}
      <div className="h-1 w-12 bg-amber-500" />

      {/* Restricted access information */}
      <div className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold text-ink">
          Solo para cuentas autorizadas
        </h2>

        <p className="text-sm leading-relaxed text-ink">
          El acceso a esta plataforma está restringido
          a usuarios autorizados.
        </p>
      </div>

    </section>
  )
}