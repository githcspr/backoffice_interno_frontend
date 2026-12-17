import { useCallback } from "react";
import { apiClient } from "../../api/apiClient";
import { useAuth } from "../auth/AuthContext";
import { useApi } from "../../hooks/useApi";

export function useBillingCalculationApi() {
  const { loading, error, run } = useApi();
  const { token } = useAuth();

  const preview = useCallback(
    (payload) => run(() => apiClient.post("/api/billing-calculations/preview", payload, { token })),
    [run, token]
  );

  const close = useCallback(
    (payload) => run(() => apiClient.post("/api/billing-calculations/close", payload, { token })),
    [run, token]
  );

  return { preview, close, loading, error };
}
