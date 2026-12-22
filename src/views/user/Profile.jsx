import { useAuth } from "../../controller/features/auth/AuthContext";
import AccountForm from "./AccountForm";

export default function Profile() {
  const { profile, isAdmin } = useAuth();
  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="page-heading">Perfil</h1>
      <p className="page-summary">Consultá los datos de tu cuenta y actualizá tu contraseña.</p>
      <div className="mt-7 grid items-start gap-6 lg:grid-cols-[2fr_3fr]">
        <section className="surface p-6">
          <h2 className="text-lg font-semibold">Mi cuenta</h2>
          <dl className="mt-5 space-y-5 text-sm">
            <div>
              <dt className="mb-1 text-slate-500">Correo electrónico</dt>
              <dd className="font-medium break-all">{profile.email}</dd>
            </div>
            <div>
              <dt className="mb-1 text-slate-500">Rol</dt>
              <dd className="font-medium">{isAdmin ? "Administrador" : "Usuario"}</dd>
            </div>
          </dl>
        </section>
        <AccountForm />
      </div>
    </div>
  );
}
