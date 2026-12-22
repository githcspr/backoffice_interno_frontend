import { useAuthApi } from "../../controller/features/auth/useAuthApi";
import { useAuth } from "../../controller/features/auth/AuthContext";
import logoSail from "../../assets/logo_sail.png";

export default function LoginView() {
  const { login, loading, error } = useAuthApi();
  const { setSessionFromLogin, passwordChanged } = useAuth();

  async function onSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    try {
      setSessionFromLogin(await login({ email: data.get("email").trim(), password: data.get("password") }));
    } catch {
      // useAuthApi expone el mensaje para mostrarlo en el formulario.
    }
  }

  return (
    <main className="grid min-h-dvh place-items-center bg-slate-50 p-5 text-slate-900">
      <form onSubmit={onSubmit} className="surface w-full max-w-sm space-y-5 p-7 sm:p-9">
        <img src={logoSail} alt="SAIL" className="mx-auto w-32" />
        <h1 className="text-center text-2xl font-semibold tracking-tight">Mis Resultados</h1>
        {passwordChanged && !error && (
          <p className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-800" role="status">
            Contraseña actualizada. Ingresá con tu nueva contraseña.
          </p>
        )}
        <div>
          <label className="field-label" htmlFor="email">Correo electrónico</label>
          <input className="field-input" id="email" name="email" type="email" required autoComplete="username" />
        </div>
        <div>
          <label className="field-label" htmlFor="password">Contraseña</label>
          <input className="field-input" id="password" name="password" type="password" required autoComplete="current-password" />
        </div>
        {error && <p role="alert" className="text-sm text-red-800">{error.data?.message || "No se pudo iniciar sesión. Volvé a intentarlo."}</p>}
        <button type="submit" disabled={loading} className="primary-action w-full">
          {loading ? "Ingresando…" : "Iniciar sesión"}
        </button>
      </form>
    </main>
  );
}
