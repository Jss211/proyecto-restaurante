import type { CartItem, DeliveryType } from '../types/restaurant';
import { formatCurrency } from './format';

// Número de WhatsApp del negocio (puedes cambiarlo por el de tu familiar)
// Formato internacional: Código de país (51 para Perú) seguido del número móvil de 9 dígitos
export const RESTAURANT_PHONE = '51987654321';

interface WhatsAppOrderData {
  customerName: string;
  phone: string;
  address?: string;
  deliveryType: DeliveryType;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  paymentMethod: 'yape' | 'plin' | 'efectivo';
}

/**
 * Genera el enlace directo a WhatsApp con el mensaje estructurado de forma 100% limpia y profesional,
 * sin emojis, usando viñetas y formato estándar legible para la cocina y el repartidor.
 */
export function buildWhatsAppLink(order: WhatsAppOrderData): string {
  const deliveryLabel =
    order.deliveryType === 'delivery'
      ? 'Delivery a domicilio'
      : 'Retiro en puesto carretillero';

  // Construimos la lista de platos con sus notas
  const itemsText = order.items
    .map((item) => {
      const line = `• ${item.quantity}x ${item.dish.name} - ${formatCurrency(
        item.dish.price * item.quantity
      )}`;
      const note = item.notes?.trim() ? `\n   ↳ _Nota: ${item.notes.trim()}_` : '';
      return line + note;
    })
    .join('\n');

  // Mensaje estructurado con negritas de WhatsApp (*texto*)
  const message = `¡Hola *El Chino Marino*!
Quiero realizar un pedido desde la página web:

*Cliente:* ${order.customerName}
*Teléfono:* ${order.phone}
*Tipo de Entrega:* ${deliveryLabel}
${order.deliveryType === 'delivery' && order.address ? `*Dirección:* ${order.address}\n` : ''}
*Detalle del pedido:*
${itemsText}

*Resumen del Presupuesto:*
- Subtotal: ${formatCurrency(order.subtotal)}
- Costo de Entrega: ${order.deliveryFee > 0 ? formatCurrency(order.deliveryFee) : 'Gratis'}
*TOTAL A PAGAR: ${formatCurrency(order.total)}*
*Método de Pago:* ${order.paymentMethod.toUpperCase()}

¡Muchas gracias! Quedo a la espera de la confirmación.`;

  return `https://wa.me/${RESTAURANT_PHONE}?text=${encodeURIComponent(message)}`;
}
