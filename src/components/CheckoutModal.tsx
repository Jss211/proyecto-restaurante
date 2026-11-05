import { useState } from 'react';
import type { CartItem, DeliveryType } from '../types/restaurant';
import { formatCurrency } from '../utils/format';
import { buildWhatsAppLink } from '../utils/whatsapp';
import { X, Send, User, Phone, MapPin, CheckCircle2 } from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  deliveryType: DeliveryType;
  onOrderCompleted: () => void;
}

export default function CheckoutModal({
  isOpen,
  onClose,
  items,
  subtotal,
  deliveryFee,
  total,
  deliveryType,
  onOrderCompleted,
}: CheckoutModalProps) {
  // Estado del formulario de contacto
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'yape' | 'plin' | 'efectivo'>('yape');
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  // Manejo del envío del pedido
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    // Validaciones básicas de cliente
    if (!customerName.trim()) {
      setErrorMsg('Por favor ingresa tu nombre completo.');
      return;
    }

    if (!phone.trim() || phone.trim().length < 9) {
      setErrorMsg('Por favor ingresa un número de teléfono válido (9 dígitos).');
      return;
    }

    if (deliveryType === 'delivery' && !address.trim()) {
      setErrorMsg('Por favor ingresa tu dirección de entrega y alguna referencia.');
      return;
    }

    // Generamos el enlace oficial de WhatsApp con todo el presupuesto formateado
    const whatsappUrl = buildWhatsAppLink({
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      deliveryType,
      items,
      subtotal,
      deliveryFee,
      total,
      paymentMethod,
    });

    // Abrimos WhatsApp en una pestaña nueva o directamente en la app del celular
    window.open(whatsappUrl, '_blank');

    // Vaciamos el carrito y cerramos el modal
    onOrderCompleted();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto p-4 flex items-center justify-center">
      {/* Fondo oscuro traslúcido */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Tarjeta del Modal */}
      <div className="relative bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-100 z-10">
        
        {/* Cabecera */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div>
            <h3 className="text-xl font-black text-slate-900">
              Finalizar Pedido
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Te conectaremos directo con el WhatsApp de la carretilla
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mensaje de error si falta algún dato */}
        {errorMsg && (
          <div className="mt-3 p-3 bg-red-50 text-red-600 rounded-xl text-xs font-semibold border border-red-200">
            {errorMsg}
          </div>
        )}

        {/* Formulario de Datos */}
        <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
          
          {/* Campo: Nombre */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              ¿A nombre de quién va el pedido? *
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                required
                placeholder="Ej. Juan Pérez"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red"
              />
            </div>
          </div>

          {/* Campo: Teléfono */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Número de Celular *
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="tel"
                required
                placeholder="Ej. 987 654 321"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red"
              />
            </div>
          </div>

          {/* Campo: Dirección (solo si es delivery) */}
          {deliveryType === 'delivery' && (
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Dirección exacta y referencia *
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  required
                  placeholder="Ej: Jr. Lima 123 (Frente al parque)"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-red/20 focus:border-brand-red"
                />
              </div>
            </div>
          )}

          {/* Selector de Método de Pago */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              ¿Cómo vas a pagar?
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setPaymentMethod('yape')}
                className={`py-2 px-2.5 rounded-xl text-xs font-bold border transition cursor-pointer flex flex-col items-center justify-center gap-1 ${
                  paymentMethod === 'yape'
                    ? 'border-purple-600 bg-purple-50 text-purple-700'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                <span>Yape</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('plin')}
                className={`py-2 px-2.5 rounded-xl text-xs font-bold border transition cursor-pointer flex flex-col items-center justify-center gap-1 ${
                  paymentMethod === 'plin'
                    ? 'border-cyan-600 bg-cyan-50 text-cyan-700'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                <span>Plin</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('efectivo')}
                className={`py-2 px-2.5 rounded-xl text-xs font-bold border transition cursor-pointer flex flex-col items-center justify-center gap-1 ${
                  paymentMethod === 'efectivo'
                    ? 'border-emerald-600 bg-emerald-50 text-emerald-700'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                <span>Efectivo</span>
              </button>
            </div>
          </div>

          {/* Resumen Total */}
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-between text-xs">
            <span className="font-bold text-slate-600">Total a pagar:</span>
            <span className="text-base font-black text-brand-red">
              {formatCurrency(total)}
            </span>
          </div>

          {/* Botón de Enviar a WhatsApp */}
          <button
            type="submit"
            className="w-full mt-2 bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white py-3.5 px-4 rounded-2xl font-black text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/25 transition cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>Enviar Pedido a WhatsApp</span>
          </button>
        </form>

        <div className="mt-3 text-center flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
          <span>Atención rápida y directa sin intermediarios</span>
        </div>

      </div>
    </div>
  );
}
