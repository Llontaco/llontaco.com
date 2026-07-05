import { Link } from "react-router-dom";
import { Icon } from "./Icon";
import { contactOnWhatsApp } from "../lib/whatsapp";

export default function Header({ onMenu }) {
  return (
    <header className="sticky top-0 z-20 border-b border-white/[0.06] bg-ink-950/80 backdrop-blur-xl">
      <div className="flex h-16 items-center gap-3 px-4 sm:px-6">
        <button onClick={onMenu} className="rounded-lg p-2 text-slate-300 hover:bg-white/5 lg:hidden">
          <Icon.Menu className="h-5 w-5" />
        </button>

        <Link to="/" className="group flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-violet-500 shadow-lg shadow-brand-500/30">
            <Icon.Bolt className="h-5 w-5 text-white" />
          </span>
          <span className="font-display text-lg font-extrabold tracking-tight text-white">
            Llontaco <span className="text-gradient">Streaming</span>
          </span>
        </Link>

        <nav className="ml-4 hidden items-center gap-1 text-sm font-medium text-slate-400 md:flex">
          <Link to="/" className="rounded-lg px-3 py-2 hover:bg-white/5 hover:text-white">Inicio</Link>
          <Link to="/categoria/combos-streaming" className="rounded-lg px-3 py-2 hover:bg-white/5 hover:text-white">Combos</Link>
          <Link to="/categoria/netflix" className="rounded-lg px-3 py-2 hover:bg-white/5 hover:text-white">Streaming</Link>
        </nav>

        <button
          onClick={() => contactOnWhatsApp()}
          className="ml-auto inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-3.5 py-2 text-sm font-bold text-white shadow-lg shadow-emerald-500/25 transition hover:brightness-110 active:scale-95 sm:px-4"
        >
          <Icon.Whats className="h-4 w-4" />
          <span className="hidden sm:inline">Escríbenos</span>
        </button>
      </div>
    </header>
  );
}
