import { NavLink } from "react-router-dom";
import { categories } from "../data/catalog";
import { Icon } from "./Icon";
import BrandLogo from "./BrandLogo";

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {/* overlay móvil */}
      <div
        onClick={onClose}
        className={`fixed inset-0 z-30 bg-ink-950/70 backdrop-blur-sm transition-opacity lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        className={`fixed left-0 top-0 z-40 flex h-full w-72 flex-col border-r border-white/[0.06] bg-ink-900/95 backdrop-blur-xl transition-transform duration-300 lg:sticky lg:top-16 lg:z-10 lg:h-[calc(100vh-4rem)] lg:translate-x-0 lg:bg-ink-900/40 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between gap-2 border-b border-white/[0.06] px-5 py-4">
          <div className="inline-flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider text-white">
            <Icon.Grid className="h-4 w-4 text-brand-400" /> Categorías
          </div>
          <button onClick={onClose} className="rounded-lg p-1 text-slate-400 hover:bg-white/5 lg:hidden">
            <Icon.Close className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 py-3">
          {categories.map((c) => (
            <NavLink
              key={c.id}
              to={`/categoria/${c.id}`}
              onClick={onClose}
              className={({ isActive }) =>
                `group flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
                  isActive
                    ? "bg-gradient-to-r from-brand-500/20 to-violet-500/10 text-white ring-1 ring-brand-400/30"
                    : "text-slate-400 hover:bg-white/[0.04] hover:text-slate-100"
                }`
              }
            >
              <span className="flex items-center gap-3">
                <BrandLogo category={c} className="h-6 w-6" rounded="rounded-md" />
                {c.name}
              </span>
              <Icon.Chevron className="h-4 w-4 opacity-0 transition group-hover:opacity-60" />
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
}
