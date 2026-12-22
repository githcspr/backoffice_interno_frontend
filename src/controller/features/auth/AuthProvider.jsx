import { useEffect, useState } from "react";
import { apiClient } from "../../api/apiClient";
import { AuthContext } from "./AuthContext";

const STORAGE_KEY = "auth";

function loadAuth() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (stored?.token && stored.expiresAtMs > Date.now()) return stored;
  } catch {
    // Ignorar sesiones incompletas.
  }
  return null;
}

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(loadAuth);
  const [profile, setProfile] = useState(null);
  const [failed, setFailed] = useState(false);
  const [passwordChanged, setPasswordChanged] = useState(false);

  function logout() {
    localStorage.removeItem(STORAGE_KEY);
    setAuth(null);
    setProfile(null);
    setFailed(false);
  }

  function setSessionFromLogin({ token, expiresInSeconds }) {
    setPasswordChanged(false);
    const session = { token, expiresAtMs: Date.now() + expiresInSeconds * 1000 };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    setAuth(session);
  }

  useEffect(() => {
    if (!auth) return;
    const id = setTimeout(logout, Math.max(0, auth.expiresAtMs - Date.now()));
    const onStorage = (event) => {
      if (event.key === STORAGE_KEY || event.key === null) {
        setProfile(null);
        setFailed(false);
        setAuth(loadAuth());
      }
    };
    const onExpired = (event) => {
      if (event.detail === auth.token) logout();
    };
    window.addEventListener("storage", onStorage);
    window.addEventListener("session-expired", onExpired);
    return () => {
      clearTimeout(id);
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("session-expired", onExpired);
    };
  }, [auth]);

  useEffect(() => {
    if (!auth || failed) return;
    let active = true;
    apiClient.get("/auth/me", { token: auth.token })
      .then((data) => { if (active) setProfile(data); })
      .catch((error) => { if (active && error.status !== 401) setFailed(true); });
    return () => { active = false; };
  }, [auth, failed]);

  if (auth && !profile) {
    return (
      <div className="grid min-h-dvh place-content-center gap-4 p-6 text-center" role="status">
        {failed ? <>
          <p>No pudimos cargar tu cuenta.</p>
          <button className="primary-action" onClick={() => setFailed(false)}>Reintentar</button>
          <button onClick={logout}>Cerrar sesión</button>
        </> : "Cargando tu cuenta…"}
      </div>
    );
  }

  const value = {
    token: auth?.token, isAuthenticated: Boolean(auth), profile,
    isAdmin: profile?.role === "ADMIN", setSessionFromLogin, logout, passwordChanged,
    onPasswordChanged() {
      setPasswordChanged(true);
      logout();
    },
  };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
