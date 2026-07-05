// ============================================================
//  CATÁLOGO DE PRODUCTOS  —  edita libremente este archivo
//  Para añadir productos: copia un objeto dentro de "products"
//  usando el "categoryId" correcto. Las imágenes pueden ser URLs.
// ============================================================

export const WHATSAPP_NUMBER = "51960417087"; // +51 960 417 087 (sin signos)

// --- CATEGORÍAS (orden del sidebar) ---
// "logo" → ruta a un logo real en /public/logos (reemplaza al emoji "icon").
// El "icon" se mantiene como respaldo para las categorías sin logo propio.
export const categories = [
  { id: "apple", name: "Apple TV", icon: "🍎", logo: "/logos/apple.svg" },
  { id: "canva", name: "Canva", icon: "🎨", logo: "/logos/canva.svg" },
  { id: "cap-cut", name: "Cap Cut", icon: "✂️", logo: "/logos/cap-cut.svg" },
  { id: "combos-streaming", name: "Combos Streaming", icon: "🎬" },
  { id: "crunchyroll", name: "Crunchyroll", icon: "🍥", logo: "/logos/crunchyroll.svg" },
  { id: "deezer", name: "Deezer", icon: "🎵" },
  { id: "dgo", name: "Dgo", icon: "📡" },
  { id: "disney", name: "Disney+", icon: "🏰", logo: "/logos/disney.svg" },
  { id: "flujo-tv", name: "Flujo Tv", icon: "🔴" },
  { id: "iax", name: "IA's", icon: "🧠" },
  { id: "iptv", name: "IPTV", icon: "📶" },
  { id: "licencias", name: "Licencias", icon: "🔑" },
  { id: "max", name: "HBO Max", icon: "🅷", logo: "/logos/max.svg" },
  { id: "movistar-play", name: "Movistar Play", icon: "▶️" },
  { id: "netflix", name: "Netflix", icon: "🎞️", logo: "/logos/netflix.svg" },
  { id: "paramount", name: "Paramount", icon: "⛰️" },
  { id: "prime-video", name: "Prime Video", icon: "📦", logo: "/logos/prime-video.svg" },
  { id: "redes-sociales", name: "Redes Sociales", icon: "📱" },
  { id: "servicios-extras", name: "Servicios Extras", icon: "⚙️" },
  { id: "sorteos", name: "Sorteos", icon: "🎟️" },
  { id: "spotify", name: "Spotify", icon: "🟢", logo: "/logos/spotify.svg" },
  { id: "tidal", name: "Tidal", icon: "🌊" },
  { id: "viki-rakuten", name: "Viki Rakuten", icon: "🎭" },
  { id: "vix", name: "Vix", icon: "📽️" },
  { id: "vpn", name: "VPN", icon: "🛡️" },
  { id: "wita-tv", name: "Wita Tv", icon: "🛰️" },
  { id: "youtube-premium", name: "Youtube Premium", icon: "▶️", logo: "/logos/youtube-premium.svg" },
];

// Imagen genérica por categoría (degradado SVG inline, sin depender de red)
const grad = (a, b, label) =>
  `data:image/svg+xml;utf8,` +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='640' height='400'>
      <defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
        <stop offset='0' stop-color='${a}'/><stop offset='1' stop-color='${b}'/>
      </linearGradient></defs>
      <rect width='640' height='400' fill='url(#g)'/>
      <text x='50%' y='52%' font-family='Sora,Arial' font-size='52' font-weight='800'
        fill='white' fill-opacity='0.92' text-anchor='middle'>${label}</text>
    </svg>`
  );

// estado: "stock" | "pedido" | "agotado"  (mapea a los badges)
const P = (id, categoryId, name, description, price, oldPrice, opts = {}) => ({
  id,
  categoryId,
  name,
  description,
  price,
  oldPrice: oldPrice || null,
  rating: opts.rating ?? 4.9,
  duration: opts.duration ?? "30 días",
  status: opts.status ?? "stock",
  stock: opts.stock ?? 5,
  badge: opts.badge ?? null, // "OFERTA"
  image: opts.image ?? grad(opts.c1 || "#0ea5e9", opts.c2 || "#8b5cf6", name.split(" ")[0]),
  // "cover" = la imagen/logo llena todo el cuadro (default). "contain" = se ve
  // completa y centrada sin recortes. Pasa { fit: "contain" } si lo necesitas.
  fit: opts.fit ?? "cover",
});

export const products = [
  // Crunchyroll
  P("cr-1", "crunchyroll", "Crunchyroll Perfil x 30 días", "Acceso a perfil individual con catálogo completo de anime en HD y sin anuncios.", 7.00, null, { status: "stock", stock: 5, image: "/products/crunchyroll-perfil.png", fit: "cover", c1: "#f97316", c2: "#ea580c" }),
  P("cr-2", "crunchyroll", "Crunchyroll Cuenta Completa", "Cuenta completa renovable con todos los perfiles. Estrenos simultáneos con Japón.", 20.00, null, { status: "pedido", stock: 16, image: "/products/crunchyroll-cuenta.png", fit: "cover", c1: "#fb923c", c2: "#c2410c" }),
  P("cr-4", "crunchyroll", "Crunchyroll Perfil Anual", "Perfil con suscripción anual. Mejor precio del año, sin anuncios.", 45.00, null, { duration: "1 año", image: "/products/crunchyanual.png", fit: "cover", c1: "#78350f", c2: "#451a03" }),

  // Netflix
  P("nf-1", "netflix", "NETFLIX PERFIL 4K ULTRA HD", "Perfil privado en plan Premium 4K. Series y películas en máxima calidad.", 14.00, null, { image: "/products/NETFLIX.png", c1: "#dc2626", c2: "#7f1d1d" }),

  // Disney
  P("ds-1", "disney", "DISNEY PREMIUM CUENTA /SIN ESPN", "Cuenta Premium 4K con Disney, Pixar, Marvel, Star Wars y National Geographic.", 9.00, null, { image: "/products/disney.png", c1: "#2563eb", c2: "#1e3a8a" }),
  P("ds-2", "disney", "DISNEY PREMIUM CON ESPN", "Incluye los 7 canales ESPN: vive todos los partidos y el mejor fútbol en vivo.", 13.00, null, { image: "/products/disney.png", c1: "#3b82f6", c2: "#1e40af" }),

  // Spotify
  P("sp-1", "spotify", "Spotify Premium Individual", "Música sin anuncios, descargas offline y saltos ilimitados por 30 días.", 1.50, null, { c1: "#22c55e", c2: "#15803d" }),
  P("sp-2", "spotify", "Spotify Premium Familiar", "Hasta 6 cuentas con control parental y mezclas grupales.", 4.50, 6.00, { badge: "OFERTA", stock: 7, c1: "#16a34a", c2: "#14532d" }),

  // Max
  P("mx-1", "max", "HBO PERFIL PLATINO", "Perfil Platino con estrenos de Warner, DC y series originales en 4K.", 8.00, null, { image: "/products/hbo-platino.png", c1: "#7c3aed", c2: "#4c1d95" }),

  // Prime Video
  P("pv-1", "prime-video", "Prime Video 30 días", "Catálogo Amazon Originals y estrenos exclusivos en HD.", 9.00, null, { image: "/products/prime-video.jpg", c1: "#0ea5e9", c2: "#0c4a6e" }),

  // Paramount
  P("pm-1", "paramount", "Paramount+ Premium", "Estrenos de cine, deportes y series originales sin anuncios.", 12.00, null, { status: "agotado", stock: 0, image: "/products/paramount.gif", c1: "#1d4ed8", c2: "#172554" }),

  // YouTube Premium
  P("yt-1", "youtube-premium", "YouTube Premium 30 días", "Sin anuncios, reproducción en segundo plano y YouTube Music incluido.", 2.00, 3.00, { badge: "OFERTA", c1: "#ef4444", c2: "#7f1d1d" }),

  // IA's
  P("ia-1", "iax", "Combo IA's Premium", "Pack de herramientas de inteligencia artificial para productividad.", 0, null, { status: "agotado", stock: 0, image: "/products/combo.png", c1: "#06b6d4", c2: "#0e7490" }),
  P("ia-2", "iax", "GEMINI PRO AI 1 DISPOSITIVO", "Gemini Pro de Google con funciones avanzadas de IA. Para 1 dispositivo.", 14.00, null, { image: "/products/gemini.gif", c1: "#4285f4", c2: "#1a73e8" }),
  P("ia-3", "iax", "CHATGPT PRO X 1 MES", "Plan Pro de ChatGPT con acceso a los modelos más potentes por 1 mes.", 23.00, null, { image: "/products/chatgptpro.png", c1: "#10a37f", c2: "#0e7c61" }),
  P("ia-4", "iax", "CHATGPT PLUS 1 DISPO", "ChatGPT Plus con respuestas prioritarias y modelos avanzados. Para 1 dispositivo.", 17.00, null, { image: "/products/chatgptplus.png", c1: "#19c37d", c2: "#0e7c61" }),
  P("ia-5", "iax", "CLAUDE PRO", "Claude Pro de Anthropic: razonamiento avanzado y mayor capacidad.", 0, null, { status: "agotado", stock: 0, image: "/products/claude.png", c1: "#d97757", c2: "#9a4f38" }),

  // Canva
  P("cv-1", "canva", "Canva Pro 30 días", "Plantillas premium, fondos transparentes y kit de marca.", 6.00, null, { image: "/logos/canva.svg", c1: "#06b6d4", c2: "#7c3aed" }),
  P("cv-2", "canva", "Canva Pro 1 año", "Canva Pro por 12 meses: plantillas premium, fondos transparentes, kit de marca y mucho más al mejor precio del año.", 20.00, null, { duration: "1 año", image: "/logos/canva.svg", c1: "#7c3aed", c2: "#06b6d4" }),

  // Cap Cut
  P("cc-1", "cap-cut", "CapCut Pro para PC o Móvil 30 días", "Edición de video sin marca de agua y efectos premium. Compatible con PC y móvil.", 16.00, null, { image: "/logos/cap-cut.svg", c1: "#0f172a", c2: "#334155" }),

  // Deezer
  P("dz-1", "deezer", "Deezer Premium", "Música HiFi sin anuncios y descargas offline.", 8.00, null, { status: "pedido", stock: 11, image: "/products/deezer.gif", c1: "#a855f7", c2: "#581c87" }),

  // Tidal
  P("td-1", "tidal", "Tidal HiFi Plus", "Audio Master de máxima fidelidad para audiófilos.", 2.80, null, { c1: "#0891b2", c2: "#155e75" }),

  // Vix
  P("vx-1", "vix", "Vix Premium", "Cine y series en español sin anuncios.", 1.30, null, { c1: "#f43f5e", c2: "#881337" }),

  // Combos Streaming
  P("co-1", "combos-streaming", "Combo Netflix + Disney + Max", "Tres plataformas premium en un solo pack mensual al mejor precio.", 6.50, 9.90, { badge: "OFERTA", c1: "#8b5cf6", c2: "#0ea5e9" }),
  P("co-2", "combos-streaming", "Combo Música Total", "Spotify + Deezer + Tidal para tener toda la música del mundo.", 5.00, 7.50, { badge: "OFERTA", status: "pedido", stock: 6, c1: "#22c55e", c2: "#0891b2" }),

  // VPN
  P("vp-1", "vpn", "VPN Premium 30 días", "Navegación privada y segura, acceso a catálogos de otros países.", 2.00, null, { c1: "#475569", c2: "#0f172a" }),

  // Apple
  P("ap-1", "apple", "Apple TV+ 30 días", "Series y películas Apple Originals en 4K Dolby Vision.", 12.00, null, { image: "/logos/apple.svg", c1: "#52525b", c2: "#18181b" }),

  // Licencias
  P("lc-2", "licencias", "EXPRESS VPN X 3 MES (SOLO CELULAR)", "ExpressVPN por 3 meses para celular. Navegación privada y segura.", 25.00, null, { duration: "3 meses", image: "/products/expressvpn.png", c1: "#b91c1c", c2: "#450a0a" }),
  P("lc-3", "licencias", "LICENCIA WINDOWS 11/10 DE POR VIDA", "Licencia original de Windows 11/10, activación de por vida.", 30.00, null, { duration: "de por vida", image: "/products/windows.png", c1: "#2563eb", c2: "#0f172a" }),
  P("lc-4", "licencias", "EXPRESS VPN X 1 MES", "ExpressVPN por 1 mes. Navegación privada y segura en todos tus dispositivos.", 12.00, null, { duration: "30 días", image: "/products/expressvpnx1mes.png", c1: "#dc2626", c2: "#7f1d1d" }),
  P("lc-5", "licencias", "AUTODESK X 1 AÑO", "Licencia Autodesk por 1 año: AutoCAD y suite de diseño profesional.", 35.00, null, { duration: "1 año", image: "/products/autodesk.png", c1: "#0f766e", c2: "#134e4a" }),
  P("lc-6", "licencias", "MICROSOFT 365 PERSONAL", "Microsoft 365 Personal: Office completo y 1 TB de OneDrive.", 25.00, null, { duration: "1 año", image: "/products/microsoft365personal.png", c1: "#ea580c", c2: "#7c2d12" }),
  P("lc-7", "licencias", "ESET NOD32 ANTIVIRUS 1 AÑO /1PC", "ESET NOD32 Antivirus por 1 año para 1 PC. Protección completa.", 40.00, null, { duration: "1 año", image: "/products/eset.png", c1: "#1d4ed8", c2: "#172554" }),

  // Redes Sociales
  P("rs-1", "redes-sociales", "1000 Seguidores Instagram", "1000 seguidores para tu perfil de Instagram. Crecimiento real.", 20.00, null, { duration: "servicio", image: "/products/instagram.png", c1: "#ec4899", c2: "#831843" }),
  P("rs-2", "redes-sociales", "1000 Seguidores TikTok", "1000 seguidores para tu cuenta de TikTok. Crecimiento real.", 25.00, null, { duration: "servicio", image: "/products/tiktok.png", c1: "#0f172a", c2: "#334155" }),

  // Genéricos para categorías restantes (placeholders editables)
  P("dgo-1", "dgo", "DIRECTV ACTIVACION A TV-INCLUYE LIGA1MAX", "TV en vivo, deportes y películas en streaming. Incluye Liga1 Max para ver el fútbol peruano.", 35.00, null, { status: "pedido", stock: 9, image: "/products/directv.png", c1: "#facc15", c2: "#713f12" }),
  P("ft-1", "flujo-tv", "Flujo TV Premium", "Televisión en vivo con canales nacionales e internacionales. Para 1 dispositivo.", 15.00, null, { image: "/products/flujo-tv.jpg", c1: "#ef4444", c2: "#1f2937" }),
  P("ip-1", "iptv", "IPTV Full HD", "Miles de canales, películas y series bajo demanda.", 12.00, null, { duration: "30 días", image: "/products/iptv.gif", c1: "#3b82f6", c2: "#0f172a" }),
  P("mp-1", "movistar-play", "Movistar Play Premium", "Contenido en vivo y on-demand de Movistar.", 2.00, null, { c1: "#16a34a", c2: "#052e16" }),
  P("vk-1", "viki-rakuten", "Viki Rakuten Pass+", "Doramas y contenido asiático sin anuncios.", 1.80, null, { c1: "#06b6d4", c2: "#164e63" }),
  P("wt-1", "wita-tv", "Wita TV Premium", "Streaming de TV en vivo multiplataforma.", 2.40, null, { status: "pedido", stock: 8, c1: "#f59e0b", c2: "#451a03" }),
  P("se-1", "servicios-extras", "Servicio Personalizado", "Cuéntanos qué necesitas y lo conseguimos para ti.", 1.00, null, { duration: "a consultar", c1: "#64748b", c2: "#1e293b" }),
  P("se-2", "servicios-extras", "BLOQUEO DE LINEA + IMEI", "Bloqueo de línea telefónica y de IMEI del equipo en caso de pérdida o robo.", 60.00, null, { duration: "servicio", c1: "#dc2626", c2: "#450a0a" }),
  P("se-3", "servicios-extras", "DOXEO PROFESIONAL", "Servicio de búsqueda de información. Nota: depende de mi disponibilidad y solo si no estoy en universidad o trabajo.", 0, null, { duration: "a coordinar", c1: "#0f172a", c2: "#334155" }),
  P("se-4", "servicios-extras", "CENA ROMANTICA AMORAMAR AL 40%", "Descuento del 40% en cena romántica en AmoraMar.", 0, null, { duration: "servicio", c1: "#be123c", c2: "#4c0519" }),
  P("se-5", "servicios-extras", "PASAJES REDBUS CON 40% DESCUENTO", "Descuento del 40% en pasajes de bus comprados por RedBus.", 0, null, { duration: "servicio", c1: "#dc2626", c2: "#7f1d1d" }),
  P("se-6", "servicios-extras", "SMARTFIT CON 40% DE DESCUENTO", "Descuento del 40% en la membresía de Smart Fit.", 0, null, { duration: "servicio", c1: "#facc15", c2: "#713f12" }),
  P("so-1", "sorteos", "Ticket de Sorteo", "Participa en nuestros sorteos mensuales de cuentas premium.", 1.00, null, { duration: "por sorteo", c1: "#eab308", c2: "#713f12" }),
];

export const getCategory = (id) => categories.find((c) => c.id === id);
export const getProductsByCategory = (id) =>
  products.filter((p) => p.categoryId === id);
