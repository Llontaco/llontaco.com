import { Icon } from "./Icon";
import { buyOnWhatsApp } from "../lib/whatsapp";

const statusMeta = {
  stock: { label: "Stock", dot: "bg-emerald-400", text: "text-emerald-300", ring: "ring-emerald-500/30 bg-emerald-500/10" },
  pedido: { label: "A pedido", dot: "bg-amber-400", text: "text-amber-300", ring: "ring-amber-500/30 bg-amber-500/10" },
  agotado: { label: "Agotado", dot: "bg-rose-400", text: "text-rose-300", ring: "ring-rose-500/30 bg-rose-500/10" },
};

export default function ProductCard({ product, index = 0 }) {
  const s = statusMeta[product.status] || statusMeta.stock;
  const soldOut = product.status === "agotado";
  const free = Number(product.price) === 0;
  const price = Number(product.price).toFixed(2);
  const old = product.oldPrice ? Number(product.oldPrice).toFixed(2) : null;

  return (
    <article
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.06] bg-ink-850/70 shadow-card backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-400/40 hover:shadow-glow animate-fade-up"
      style={{ animationDelay: `${Math.min(index, 12) * 45}ms` }}
    >
      {/* Imagen */}
      <div className="relative aspect-[16/10] overflow-hidden bg-ink-950">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className={`h-full w-full transition-transform duration-500 group-hover:scale-105 ${
            product.fit === "contain" ? "object-contain p-5" : "object-cover"
          }`}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/80 via-ink-950/10 to-transparent" />

        {/* Badges superiores */}
        <div className="absolute inset-x-3 top-3 flex items-center justify-between">
          {product.badge ? (
            <span className="rounded-full bg-rose-500 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white shadow-lg">
              {product.badge}
            </span>
          ) : <span />}
          <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 backdrop-blur ${s.ring} ${s.text}`}>
            <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
            {s.label}{product.status !== "agotado" ? `: ${product.stock}` : ""}
          </span>
        </div>
      </div>

      {/* Cuerpo */}
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-md bg-brand-500/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand-300 ring-1 ring-brand-500/20">
            {product.categoryId.replace(/-/g, " ")}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-300">
            <Icon.Star className="h-3.5 w-3.5" /> {product.rating}
          </span>
        </div>

        <h3 className="font-display text-[15px] font-bold uppercase leading-snug text-white">
          {product.name}
        </h3>
        <p className="line-clamp-2 text-[13px] leading-relaxed text-slate-400">
          {product.description}
        </p>

        <div className="mt-auto flex items-center gap-3 pt-1 text-xs text-slate-400">
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/[0.04] px-2 py-1 ring-1 ring-white/5">
            <Icon.Clock className="h-3.5 w-3.5 text-brand-300" /> {product.duration}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500/10 px-2 py-1 font-semibold text-emerald-300 ring-1 ring-emerald-500/20">
            Entrega rápida
          </span>
        </div>

        {/* Precio */}
        <div className="flex items-end justify-between pt-1">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-2xl font-extrabold text-gradient">
              {product.priceText ? product.priceText : free ? (soldOut ? "—" : "Gratis") : `S/ ${price}`}
            </span>
            {old && <span className="text-sm text-slate-500 line-through">S/ {old}</span>}
          </div>
          <span className="text-[11px] text-slate-500">/ {product.duration}</span>
        </div>

        {/* Botón comprar */}
        <button
          onClick={() => !soldOut && buyOnWhatsApp(product)}
          disabled={soldOut}
          className={`mt-1 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-all
            ${soldOut
              ? "cursor-not-allowed bg-white/[0.04] text-slate-500 ring-1 ring-white/5"
              : "bg-gradient-to-r from-brand-500 to-violet-500 text-white shadow-lg shadow-brand-500/20 hover:shadow-brand-500/40 hover:brightness-110 active:scale-[0.98]"}`}
        >
          {soldOut ? "Agotado" : (<><Icon.Whats className="h-4 w-4" /> Comprar por WhatsApp</>)}
        </button>
      </div>
    </article>
  );
}
