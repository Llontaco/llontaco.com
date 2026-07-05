import { Link } from "react-router-dom";
import { categories, products } from "../data/catalog";
import ProductCard from "../components/ProductCard";
import Seo from "../components/Seo";
import { Icon } from "../components/Icon";
import BrandLogo from "../components/BrandLogo";
import { contactOnWhatsApp } from "../lib/whatsapp";

const featured = products.filter((p) => p.badge === "OFERTA").slice(0, 4);
const popularCats = ["netflix", "disney", "spotify", "max", "crunchyroll", "combos-streaming", "youtube-premium", "prime-video"];

export default function HomePage() {
  return (
    <div className="px-4 py-6 sm:px-6 lg:px-8">
      <Seo path="/" />

      {/* HERO */}
      <section className="relative overflow-hidden rounded-3xl border border-white/[0.06] bg-ink-900/50 px-6 py-12 sm:px-10 sm:py-16">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-violet-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-10 h-72 w-72 rounded-full bg-brand-500/20 blur-3xl" />

        <div className="relative max-w-2xl animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-300 ring-1 ring-emerald-500/20">
            <Icon.Bolt className="h-3.5 w-3.5" /> Activación inmediata
          </span>
          <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl">
            Tu entretenimiento <span className="text-gradient">premium</span>, al mejor precio.
          </h1>
          <p className="mt-4 max-w-xl text-base text-slate-300">
            Cuentas de streaming, música, inteligencia artificial y servicios digitales.
            Elige, presiona comprar y coordina todo por WhatsApp en segundos.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/categoria/combos-streaming"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-500 to-violet-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-brand-500/25 transition hover:brightness-110 active:scale-95"
            >
              Ver combos <Icon.Chevron className="h-4 w-4" />
            </Link>
            <button
              onClick={() => contactOnWhatsApp()}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-500/25 transition hover:brightness-110 active:scale-95"
            >
              <Icon.Whats className="h-4 w-4" /> Escríbenos
            </button>
          </div>

          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm text-slate-400">
            <span className="inline-flex items-center gap-2"><Icon.Shield className="h-4 w-4 text-brand-300" /> Cuentas garantizadas</span>
            <span className="inline-flex items-center gap-2"><Icon.Clock className="h-4 w-4 text-brand-300" /> Entrega en minutos</span>
            <span className="inline-flex items-center gap-2"><Icon.Star className="h-4 w-4 text-amber-300" /> +5.000 clientes</span>
          </div>
        </div>
      </section>

      {/* CATEGORÍAS POPULARES */}
      <section className="mt-10">
        <h2 className="font-display text-xl font-bold text-white">Categorías populares</h2>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {popularCats.map((id) => {
            const c = categories.find((x) => x.id === id);
            return (
              <Link
                key={id}
                to={`/categoria/${id}`}
                className="group flex flex-col items-center gap-2 rounded-2xl border border-white/[0.06] bg-ink-850/60 px-3 py-5 text-center transition hover:-translate-y-1 hover:border-brand-400/40 hover:shadow-glow"
              >
                <BrandLogo category={c} className="h-12 w-12 transition group-hover:scale-110" rounded="rounded-xl" />
                <span className="text-xs font-semibold text-slate-300">{c.name}</span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* DESTACADOS */}
      <section className="mt-12">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl font-bold text-white">🔥 Ofertas destacadas</h2>
          <Link to="/categoria/combos-streaming" className="text-sm font-semibold text-brand-300 hover:underline">
            Ver más
          </Link>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </section>

      {/* CÓMO COMPRAR */}
      <section className="mt-12 rounded-3xl border border-white/[0.06] bg-ink-900/40 p-6 sm:p-8">
        <h2 className="font-display text-xl font-bold text-white">¿Cómo comprar?</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {[
            { n: "1", t: "Elige tu producto", d: "Explora las categorías y encuentra el servicio que necesitas." },
            { n: "2", t: "Presiona comprar", d: "Se abre WhatsApp con el detalle del producto ya escrito." },
            { n: "3", t: "Coordina y disfruta", d: "Confirmamos el pago y activamos tu cuenta al instante." },
          ].map((s) => (
            <div key={s.n} className="rounded-2xl border border-white/[0.05] bg-ink-850/50 p-5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-violet-500 font-display font-bold text-white">
                {s.n}
              </span>
              <p className="mt-3 font-semibold text-white">{s.t}</p>
              <p className="mt-1 text-sm text-slate-400">{s.d}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
