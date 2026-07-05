import { Icon } from "./Icon";
import { contactOnWhatsApp } from "../lib/whatsapp";

export function FloatingWhats() {
  return (
    <button
      onClick={() => contactOnWhatsApp()}
      aria-label="Contactar por WhatsApp"
      className="fixed bottom-5 right-5 z-30 grid h-14 w-14 place-items-center rounded-full bg-emerald-500 text-white shadow-2xl shadow-emerald-500/40 transition hover:scale-110 active:scale-95 animate-float"
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500/40" />
      <Icon.Whats className="relative h-7 w-7" />
    </button>
  );
}

export function SearchBar({ value, onChange, status, onStatus }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <div className="relative flex-1">
        <Icon.Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Buscar producto…"
          className="w-full rounded-xl border border-white/[0.06] bg-ink-850/70 py-3 pl-11 pr-4 text-sm text-slate-100 placeholder:text-slate-500 outline-none transition focus:border-brand-400/50 focus:ring-2 focus:ring-brand-400/20"
        />
      </div>
      <select
        value={status}
        onChange={(e) => onStatus(e.target.value)}
        className="rounded-xl border border-white/[0.06] bg-ink-850/70 px-4 py-3 text-sm font-medium text-slate-200 outline-none transition focus:border-brand-400/50 focus:ring-2 focus:ring-brand-400/20"
      >
        <option value="all">Estado: Todos</option>
        <option value="stock">En stock</option>
        <option value="pedido">A pedido</option>
        <option value="agotado">Agotado</option>
      </select>
    </div>
  );
}
