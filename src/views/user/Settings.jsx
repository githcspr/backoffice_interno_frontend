import AccountForm from "./AccountForm";

export default function Settings() {
  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="page-heading">Configuración</h1>
      <p className="page-summary">Dale acceso a Mis Resultados a otra persona de tu equipo.</p>
      <div className="mt-7 grid items-start gap-6 lg:grid-cols-[3fr_2fr]">
        <AccountForm createUser />
        <section className="surface p-6">
          <h2 className="text-lg font-semibold">Permisos de la cuenta</h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            La cuenta tendrá el rol de <strong>Usuario</strong>. Podrá consultar resultados,
            configurar aseguradoras y cerrar cálculos de facturación.
          </p>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Solo los administradores pueden crear cuentas.
          </p>
        </section>
      </div>
    </div>
  );
}
