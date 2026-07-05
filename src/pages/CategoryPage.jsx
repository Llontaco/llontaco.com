import { useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getCategory, getProductsByCategory } from "../data/catalog";
import ProductCard from "../components/ProductCard";
import { SearchBar } from "../components/Widgets";
import Seo from "../components/Seo";
import BrandLogo from "../components/BrandLogo";

export default function CategoryPage() {
  const { id } = useParams();
  const category = getCategory(id);
  const all = useMemo(() => getProductsByCategory(id), [id]);

  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");

  const filtered = useMemo(() => {
    return all.filter((p) => {
      const matchQ =
        !query ||
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.description.toLowerCase().includes(query.toLowerCase());
      const matchS = status === "all" || p.status === status;
      return matchQ && matchS;
    });
  }, [all, query, status]);

  if (!category) {
    return (
      <div className="grid min-h-[50vh] place-items-center text-center">
        <div>
          <p className="font-display text-2xl font-bold text-white">Categoría no encontrada</p>
          <Link to="/" className="mt-3 inline-block text-brand-300 hover:underline">Volver al inicio</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 py-6 sm:px-6 lg:px-8">
      <Seo
        title={category.name}
        description={`Compra ${category.name} al mejor precio en Perú. ${all.length} productos disponibles con entrega rápida por WhatsApp.`}
        path={`/categoria/${id}`}
      />

      {/* Encabezado */}
      <div className="mb-6">
        <nav className="mb-2 flex items-center gap-1.5 text-xs text-slate-500">
          <Link to="/" className="hover:text-slate-300">Inicio</Link>
          <span>/</span>
          <span className="text-slate-300">{category.name}</span>
        </nav>
        <h1 className="flex items-center gap-3 font-display text-3xl font-extrabold text-white sm:text-4xl">
          <BrandLogo category={category} className="h-10 w-10" rounded="rounded-xl" />
          {category.name}
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          {filtered.length} de {all.length} producto{all.length !== 1 ? "s" : ""} disponible{all.length !== 1 ? "s" : ""}
        </p>
      </div>

      {/* Búsqueda + filtro */}
      <div className="mb-7 rounded-2xl border border-white/[0.06] bg-ink-900/40 p-3">
        <SearchBar value={query} onChange={setQuery} status={status} onStatus={setStatus} />
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-white/10 bg-ink-900/30 px-6 py-16 text-center">
          <p className="text-lg font-semibold text-slate-200">Sin resultados</p>
          <p className="mt-1 text-sm text-slate-400">
            No encontramos productos con esos filtros. Prueba otra búsqueda o escríbenos por WhatsApp.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {filtered.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
