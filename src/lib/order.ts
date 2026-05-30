import { WHATSAPP_NUMBER } from "@/data/menu";
import { formatMoney } from "@/lib/format";
import type { CartItem, DeliveryType } from "@/types";

type BuildWhatsAppMessageArgs = {
  address: string;
  cartItems: CartItem[];
  customerName: string;
  deliveryType: DeliveryType;
  total: number;
};

export function buildWhatsAppMessage({
  address,
  cartItems,
  customerName,
  deliveryType,
  total,
}: BuildWhatsAppMessageArgs) {
  const destination = deliveryType === "Retiro en local" ? "Retiro en local" : address;
  const detail = cartItems
    .map((item) => `- ${item.quantity}x ${item.name} (${formatMoney(item.price)} c/u)`)
    .join("\n");

  return [
    "*NUEVO PEDIDO DE LA WEB*",
    `*Cliente:* ${customerName}`,
    `*Entrega:* ${deliveryType}`,
    `*Dirección:* ${destination}`,
    "",
    "*Detalle del Pedido:*",
    detail,
    "",
    `*Total a Pagar:* ${formatMoney(total)}`,
  ].join("\n");
}

export function getWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
