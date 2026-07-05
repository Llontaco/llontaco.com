// Muestra el logo real de la plataforma (category.logo).
// Si la categoría no tiene logo propio, cae de vuelta al emoji (category.icon).
export default function BrandLogo({ category, className = "h-8 w-8", rounded = "rounded-lg" }) {
  if (category?.logo) {
    return (
      <img
        src={category.logo}
        alt={category.name}
        loading="lazy"
        className={`${className} ${rounded} object-cover ring-1 ring-white/10`}
      />
    );
  }
  return (
    <span className={`grid ${className} ${rounded} place-items-center bg-white/[0.06] text-base ring-1 ring-white/10`}>
      {category?.icon}
    </span>
  );
}
