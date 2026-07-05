import { Helmet } from "react-helmet-async";

const SITE = "Llontaco Streaming";
const BASE_URL = "https://llontacostreaming.com"; // cambia por tu dominio real

export default function Seo({ title, description, path = "/", image }) {
  const fullTitle = title ? `${title} · ${SITE}` : `${SITE} · Servicios de Streaming y Digitales`;
  const desc =
    description ||
    "Catálogo de cuentas de streaming, música, IA y servicios digitales al mejor precio en Perú. Compra fácil y rápido por WhatsApp.";
  const url = `${BASE_URL}${path}`;
  const img = image || `${BASE_URL}/og-image.png`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <link rel="canonical" href={url} />
      <meta name="robots" content="index, follow" />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={img} />
      <meta property="og:locale" content="es_PE" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />
      <meta name="twitter:image" content={img} />
    </Helmet>
  );
}
