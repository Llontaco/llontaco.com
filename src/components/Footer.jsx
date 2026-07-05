import { Link } from "react-router-dom";
import { contactOnWhatsApp } from "../lib/whatsapp";
import { Icon } from "./Icon";

export default function Footer() {
  return (
    <footer className="mt-12 border-t border-white/[0.06] bg-ink-950/60">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 font-display text-lg font-extrabold text-white">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-brand-500 to-violet-500">
                <Icon.Bolt className="h-4 w-4 text-white" />
              </span>
              Llontaco <span className="text-gradient">Streaming</span>
            </div>
            <p className="mt-3 text-sm text-slate-400">
              Servicios de streaming y digitales al mejor precio en Perú. Venta y soporte por WhatsApp.
            </p>
          </div>

          <div>
            <p className="font-semibold text-white">Navegación</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              <li><Link to="/" className="hover:text-brand-300">Inicio</Link></li>
              <li><Link to="/categoria/combos-streaming" className="hover:text-brand-300">Combos</Link></li>
              <li><Link to="/categoria/netflix" className="hover:text-brand-300">Streaming</Link></li>
              <li><Link to="/categoria/spotify" className="hover:text-brand-300">Música</Link></li>
            </ul>
          </div>

          <div>
            <p className="font-semibold text-white">Contacto</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-400">
              <li>WhatsApp: +51 960 417 087</li>
              <li>Atención: Lun a Dom</li>
              <li>Lima, Perú</li>
            </ul>
          </div>

          <div>
            <p className="font-semibold text-white">¿Necesitas ayuda?</p>
            <button
              onClick={() => contactOnWhatsApp()}
              className="mt-3 inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-bold text-white transition hover:brightness-110"
            >
              <Icon.Whats className="h-4 w-4" /> Chatear ahora
            </button>
          </div>
        </div>

        <div className="mt-8 border-t border-white/[0.06] pt-6 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} Llontaco Streaming. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}
