import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Icon from "../../components/Icon";
import { useInsuranceMasterApi } from "../../controller/features/insuranceMaster/useInsuranceMasterApi";

export default function Home() {
  const { getAllWithConfigs, error } = useInsuranceMasterApi();
  const [companies, setCompanies] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    let active = true;
    getAllWithConfigs()
      .then((rows) => {
        if (active) setCompanies(rows.filter((row) => row.insuranceName)
          .sort((a, b) => a.insuranceName.localeCompare(b.insuranceName, "es")));
      })
      .catch(() => { /* El mensaje de error incluye una opción para reintentar. */ });
    return () => { active = false; };
  }, [getAllWithConfigs]);

  const matches = companies?.filter((row) =>
    row.insuranceName.toLowerCase().includes(search.trim().toLowerCase()));

  return (
    <div className="mx-auto max-w-5xl">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="page-heading">Inicio</h1>
          <p className="page-summary">Elegí una aseguradora para calcular su facturación.</p>
        </div>
        <Link to="/billingCalculations" className="primary-action">
          <Icon name="calculator" size={18} />Nuevo cálculo
        </Link>
      </header>
      <section className="surface mt-7 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-4 p-5 sm:px-6">
          <h2 className="text-lg font-semibold">Aseguradoras configuradas</h2>
          <input type="search" value={search} onChange={e => setSearch(e.target.value)}
            className="field-input sm:max-w-60 sm:text-sm" placeholder="Buscar aseguradora" aria-label="Buscar aseguradora" />
        </div>
        {error ? (
          <div className="p-6" role="alert">
            No se pudieron cargar las aseguradoras.{" "}
            <button className="font-semibold text-red-800 underline" onClick={() => window.location.reload()}>Reintentar</button>
          </div>
        ) : !matches ? <p role="status" className="p-6">Cargando aseguradoras…</p> :
          !matches.length ? <p className="p-6 text-slate-600">
            {companies.length ? "No hay coincidencias." : "Todavía no hay aseguradoras configuradas."}
          </p> : (
            <ul className="max-h-[50dvh] divide-y divide-slate-100 overflow-y-auto border-y border-slate-200">
              {matches.map(company => (
                <li key={company.insuranceCompanyId}>
                  <Link to="/billingCalculations" state={{ insuranceCompanyId: company.insuranceCompanyId }}
                    className="group flex items-center justify-between gap-3 px-5 py-4 hover:bg-slate-50 focus-visible:-outline-offset-4 sm:px-6">
                    <div className="grid flex-1 items-center gap-1 sm:grid-cols-[2fr_1fr]">
                      <span className="text-sm font-semibold break-words">{company.insuranceName}</span>
                      <span className="text-sm text-slate-500">
                        {company.billingModel?.toUpperCase().startsWith("ENCUENTRO") ? "Por encuentro" : company.billingModel}
                      </span>
                    </div>
                    <span className="flex items-center gap-2 text-sm font-semibold text-red-800">
                      Calcular <Icon name="arrow" size={17} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        <Link to="/insuranceMaster" className="inline-flex items-center gap-2 px-6 py-4 text-sm font-medium text-slate-700 hover:underline">
          <Icon name="building" size={17} /> Administrar aseguradoras
        </Link>
      </section>
      <Link to="/resultsMaster" className="surface mt-5 flex items-center gap-4 p-5 transition-colors hover:border-slate-400 sm:px-6">
        <span className="rounded-lg bg-slate-100 p-3 text-slate-600"><Icon name="report" size={22} /></span>
        <div className="flex-1">
          <h2 className="font-semibold">Resultados de laboratorio</h2>
          <p className="mt-1 text-sm text-slate-600">Consultá los registros que se usan para calcular cada corte.</p>
        </div>
        <Icon name="arrow" />
      </Link>
    </div>
  );
}
