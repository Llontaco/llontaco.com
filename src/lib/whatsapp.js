import { WHATSAPP_NUMBER } from "../data/catalog";

export function buyOnWhatsApp(product) {
  const price = product.priceText
    ? product.priceText
    : Number(product.price) === 0
      ? "Gratis"
      : `S/ ${Number(product.price).toFixed(2)}`;
  const message =
    `Hola, estoy interesado en comprar el siguiente producto:\n\n` +
    `Producto: ${product.name}\n` +
    `Precio: ${price}\n\n` +
    `¿Podría brindarme más información?`;

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

export function contactOnWhatsApp(text = "Hola, quisiera más información sobre sus servicios.") {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}
