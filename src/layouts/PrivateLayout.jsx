import { useState } from "react";
import { Outlet, NavLink, Link } from "react-router-dom";
import { useAuth } from "../controller/features/auth/AuthContext";
import Icon from "../components/Icon";
import logo from "../assets/logo_sail.png";

const modules = [
  ["/home", "home", "Inicio"],
  ["/insuranceMaster", "building", "Aseguradoras"],
  ["/resultsMaster", "report", "Resultados"],
  ["/billingCalculations", "calculator", "Cálculos"],
];

export default function PrivateLayout() {
  const { profile, isAdmin, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const link = ([to, icon, text]) => (
    <NavLink key={to} to={to} onClick={() => setOpen(false)} className="nav-item">
      <Icon name={icon} />{text}
    </NavLink>
  );

  return (
    <div className="flex h-dvh flex-col bg-slate-50 text-slate-900 md:flex-row">
      <aside className="flex shrink-0 flex-col border-b border-slate-200 bg-white md:w-60 md:overflow-y-auto md:border-r md:border-b-0">
        <div className="flex items-center justify-between px-5 py-4 md:py-7">
          <Link to="/home" className="flex items-center gap-3" onClick={() => setOpen(false)}>
            <img src={logo} alt="SAIL" className="w-14" />
            <span className="border-l border-slate-200 pl-3 text-sm font-bold tracking-tight">Mis Resultados</span>
          </Link>
          <button className="p-2 md:hidden" onClick={() => setOpen(!open)}
            aria-expanded={open} aria-label="Menú principal" aria-controls="navigation">
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
        <nav id="navigation" aria-label="Principal" className={(open ? "flex" : "hidden") + " min-h-0 flex-1 flex-col gap-1 overflow-auto px-4 pb-5 md:flex"}>
          {modules.map(link)}
          <div className="mx-3 my-4 border-t border-slate-200" />
          {link(["/perfil", "user", "Perfil"])}
          {isAdmin && link(["/configuracion", "settings", "Configuración"])}
          <div className="mt-auto pt-6">
            <div className="mb-2 truncate px-3 text-xs text-slate-500" title={profile.email}>{profile.email}</div>
            <button className="nav-item w-full" onClick={logout}><Icon name="logout" />Cerrar sesión</button>
          </div>
        </nav>
      </aside>
      <main className="min-h-0 min-w-0 flex-1 overflow-auto p-4 md:p-7 lg:p-10">
        <Outlet />
      </main>
    </div>
  );
}
