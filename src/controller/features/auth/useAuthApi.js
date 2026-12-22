import { apiClient } from "../../api/apiClient";
import { useApi } from "../../hooks/useApi";
import { useAuth } from "./AuthContext";

export function useAuthApi() {
  const { loading, error, run } = useApi();
  const { token } = useAuth();

  const login = (credentials) => run(() => apiClient.post("/auth/login", credentials));
  const register = (payload) => run(() => apiClient.post("/auth/register", payload, { token }));
  const changePassword = (payload) => run(() => apiClient.put("/auth/password", payload, { token }));

  return { login, register, changePassword, loading, error };
}
