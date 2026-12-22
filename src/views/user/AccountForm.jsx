import { useState } from "react";
import { useAuth } from "../../controller/features/auth/AuthContext";
import { useAuthApi } from "../../controller/features/auth/useAuthApi";
import Icon from "../../components/Icon";

function PasswordField({ name, label, current = false }) {
  const [visible, setVisible] = useState(false);
  return (
    <div>
      <label className="field-label" htmlFor={name}>{label}</label>
      <div className="relative">
        <input className="field-input pr-12" id={name} name={name} required
          type={visible ? "text" : "password"}
          autoComplete={current ? "current-password" : "new-password"}
          aria-describedby={name === "password" ? "password-hint" : undefined} />
        <button type="button" className="absolute inset-y-0 right-0 px-3 text-slate-500 hover:text-slate-900"
          aria-label={(visible ? "Ocultar " : "Mostrar ") + label.toLowerCase()}
          onClick={() => setVisible(!visible)}>
          <Icon name={visible ? "hide" : "eye"} />
        </button>
      </div>
    </div>
  );
}

export default function AccountForm({ createUser = false }) {
  const { profile, onPasswordChanged } = useAuth();
  const { register, changePassword, loading } = useAuthApi();
  const [error, setError] = useState("");
  const [created, setCreated] = useState("");

  async function submit(event) {
    event.preventDefault();
    if (loading) return;
    const form = event.currentTarget;
    const { email, currentPassword, password, confirm } = Object.fromEntries(new FormData(form));
    setError("");
    setCreated("");
    if (!password.trim() || [...password].length < 8) {
      return setError("Usá al menos 8 caracteres para la contraseña.");
    }
    if (new TextEncoder().encode(password).length > 72) {
      return setError("La contraseña supera el límite de 72 bytes. Usá una más corta.");
    }
    if (password !== confirm) return setError("Las contraseñas no coinciden.");
    if (currentPassword === password) return setError("La nueva contraseña debe ser diferente de la actual.");

    try {
      if (createUser) {
        await register({ email: email.trim(), password });
        form.reset();
        setCreated(email.trim().toLowerCase());
      } else {
        await changePassword({ currentPassword, newPassword: password });
        onPasswordChanged();
      }
    } catch (err) {
      const validation = Object.values(err.data?.fields || {})[0];
      setError(validation || err.data?.message || "No se pudo completar la operación. Volvé a intentarlo.");
    }
  }

  return (
    <form className="surface p-5 sm:p-7" onSubmit={submit}
      onInput={() => { setError(""); setCreated(""); }}>
      <h2 className="mb-6 flex items-center gap-2.5 text-lg font-semibold">
        <Icon name={createUser ? "addUser" : "lock"} />
        {createUser ? "Crear usuario" : "Cambiar contraseña"}
      </h2>
      <fieldset disabled={loading} className="space-y-5">
        {createUser ? (
          <div>
            <label className="field-label" htmlFor="email">Correo electrónico</label>
            <input id="email" name="email" type="email" autoComplete="off" required maxLength={150}
              placeholder="nombre@empresa.com" className="field-input" />
          </div>
        ) : (
          <>
            <input type="hidden" name="email" autoComplete="username" value={profile.email} />
            <PasswordField name="currentPassword" label="Contraseña actual" current />
          </>
        )}
        <div>
          <PasswordField name="password" label={createUser ? "Contraseña inicial" : "Nueva contraseña"} />
          <p id="password-hint" className="mt-1.5 text-xs text-slate-500">Mínimo 8 caracteres.</p>
        </div>
        <PasswordField name="confirm" label={createUser ? "Confirmar contraseña" : "Confirmar nueva contraseña"} />
      </fieldset>
      <p className="mt-5 text-sm leading-5 text-slate-600">
        {createUser ? "El usuario podrá cambiar su contraseña desde Perfil." :
          "Al guardar, se cerrarán todas tus sesiones. Volvé a ingresar con la contraseña nueva."}
      </p>
      {error && <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-800">{error}</p>}
      {created && <p role="status" className="mt-4 rounded-lg bg-emerald-50 p-3 text-sm break-all text-emerald-800">
        Cuenta creada para {created}. Ya puede iniciar sesión.
      </p>}
      <button type="submit" disabled={loading} className="primary-action mt-6 w-full sm:w-auto">
        {loading ? "Guardando…" : createUser ? "Crear usuario" : "Guardar contraseña"}
      </button>
    </form>
  );
}
