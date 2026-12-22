import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { useInsuranceMasterApi } from "../../controller/features/insuranceMaster/useInsuranceMasterApi";
import { useBillingCalculationApi } from "../../controller/features/billingCalculations/useBillingCalculationApi";
import { showApiError } from "../../utils/showApiError";

const moneyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

function formatMoney(value) {
  return moneyFormatter.format(Number(value ?? 0));
}

function formatParticipation(value) {
  return `${(Number(value ?? 0) * 100).toFixed(2)}%`;
}

function sourceTypeLabel(sourceType) {
  if (sourceType === "OWN") return "LIS propio";
  if (sourceType === "OTHER") return "Otro LIS";
  return "Desconocido";
}

export default function BillingCalculations() {
  const { getAllWithConfigs, loading: loadingConfigs } = useInsuranceMasterApi();
  const { preview, close, loading, error } = useBillingCalculationApi();
  const [configs, setConfigs] = useState([]);
  const { state } = useLocation();
  const [insuranceCompanyId, setInsuranceCompanyId] = useState(state?.insuranceCompanyId ?? "");
  const [cutDate, setCutDate] = useState("");
  const [insurerPayment, setInsurerPayment] = useState("");
  const [result, setResult] = useState(null);

  useEffect(() => {
    getAllWithConfigs()
      .then((data) => setConfigs(Array.isArray(data) ? data : []))
      .catch(() => setConfigs([]));
  }, [getAllWithConfigs]);

  const selectedConfig = useMemo(
    () => configs.find((config) => config.insuranceCompanyId === insuranceCompanyId) ?? null,
    [configs, insuranceCompanyId]
  );
  const isPmpm = selectedConfig?.billingModel?.toUpperCase().startsWith("PMPM") ?? false;

  const clearResult = () => setResult(null);

  const buildPayload = () => ({
    insuranceCompanyId,
    cutDate: cutDate.replaceAll("-", ""),
    insurerPayment: isPmpm ? Number(insurerPayment) : null,
  });

  const onPreview = async (event) => {
    event.preventDefault();
    try {
      setResult(await preview(buildPayload()));
    } catch (apiError) {
      showApiError(apiError);
    }
  };

  const onClose = async () => {
    try {
      setResult(await close(buildPayload()));
    } catch (apiError) {
      showApiError(apiError);
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="page-heading">Cálculos de facturación</h1>
        <p className="text-sm text-gray-500">Previsualiza el corte antes de guardarlo.</p>
      </div>

      <form onSubmit={onPreview} className="grid gap-4 border bg-white p-4 md:grid-cols-3">
        <label className="block text-sm">
          <span className="mb-1 block font-medium text-gray-700">Aseguradora</span>
          <select
            value={insuranceCompanyId}
            onChange={(event) => {
              setInsuranceCompanyId(event.target.value);
              setInsurerPayment("");
              clearResult();
            }}
            className="w-full rounded border px-3 py-2"
            disabled={loadingConfigs}
            required
          >
            <option value="">Seleccionar</option>
            {configs.map((config) => (
              <option key={config.insuranceCompanyId} value={config.insuranceCompanyId}>
                {config.insuranceName} ({config.billingModel})
              </option>
            ))}
          </select>
        </label>

        <label className="block text-sm">
          <span className="mb-1 block font-medium text-gray-700">Fecha de corte</span>
          <input
            type="date"
            value={cutDate}
            onChange={(event) => {
              setCutDate(event.target.value);
              clearResult();
            }}
            className="w-full rounded border px-3 py-2"
            required
          />
        </label>

        {isPmpm && (
          <label className="block text-sm">
            <span className="mb-1 block font-medium text-gray-700">Pago de aseguradora</span>
            <input
              type="number"
              min="0"
              step="0.01"
              value={insurerPayment}
              onChange={(event) => {
                setInsurerPayment(event.target.value);
                clearResult();
              }}
              className="w-full rounded border px-3 py-2"
              required
            />
          </label>
        )}

        <div className="flex items-end md:col-span-3">
          <button
            type="submit"
            disabled={loading}
            className="rounded bg-black px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
          >
            {loading ? "Calculando..." : "Previsualizar"}
          </button>
        </div>
      </form>

      {error && <p className="text-sm text-red-600">{error.message}</p>}

      {result && (
        <section className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="border bg-white p-3">
              <div className="text-xs text-gray-500">Unidades totales</div>
              <div className="text-lg font-semibold">{result.totalUnits.toLocaleString()}</div>
            </div>
            <div className="border bg-white p-3">
              <div className="text-xs text-gray-500">Monto bruto</div>
              <div className="text-lg font-semibold">{formatMoney(result.grossAmount)}</div>
            </div>
            <div className="border bg-white p-3">
              <div className="text-xs text-gray-500">Monto final</div>
              <div className="text-lg font-semibold">{formatMoney(result.finalAmount)}</div>
            </div>
            <div className="border bg-white p-3">
              <div className="text-xs text-gray-500">Total otros LIS</div>
              <div className="text-lg font-semibold">{formatMoney(result.totalOtherLisAmount)}</div>
            </div>
          </div>

          <div className="overflow-x-auto border bg-white">
            <table className="min-w-full text-sm">
              <thead className="bg-gray-100 text-left">
                <tr>
                  <th className="px-3 py-2">LIS vendor</th>
                  <th className="px-3 py-2">Clasificación</th>
                  <th className="px-3 py-2 text-right">Unidades</th>
                  <th className="px-3 py-2 text-right">Participación</th>
                  <th className="px-3 py-2 text-right">Monto a pagar</th>
                </tr>
              </thead>
              <tbody>
                {result.vendors.map((vendor) => (
                  <tr key={vendor.lisVendor} className="border-t">
                    <td className="px-3 py-2">{vendor.lisVendor}</td>
                    <td className="px-3 py-2">{sourceTypeLabel(vendor.sourceType)}</td>
                    <td className="px-3 py-2 text-right">{vendor.units.toLocaleString()}</td>
                    <td className="px-3 py-2 text-right">
                      {formatParticipation(vendor.participation)}
                    </td>
                    <td className="px-3 py-2 text-right">{formatMoney(vendor.payableAmount)}</td>
                  </tr>
                ))}
                {result.vendors.length === 0 && (
                  <tr>
                    <td className="px-3 py-5 text-center text-gray-500" colSpan={5}>
                      No se encontraron datos para este corte.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between gap-3">
            <span className="text-sm text-gray-600">
              {result.status === "CLOSED"
                ? `Cálculo cerrado: ${result.billingRunId}`
                : "Previsualización sin guardar"}
            </span>
            {result.status === "PREVIEW" && (
              <button
                type="button"
                onClick={onClose}
                disabled={loading || result.totalUnits === 0}
                className="rounded bg-green-700 px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
              >
                Cerrar y guardar cálculo
              </button>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
