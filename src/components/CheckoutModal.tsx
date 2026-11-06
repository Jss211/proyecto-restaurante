import { useState } from 'react';
import type { CartItem, DeliveryType } from '../types/restaurant';
import { formatCurrency } from '../utils/format';
import { buildWhatsAppLink } from '../utils/whatsapp';
import { X, Send, User, Phone, MapPin, CheckCircle2 } from 'lucide-react';
import { YapeLogo, PlinLogo, CashLogo } from './PaymentBadges';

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
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'yape' | 'plin' | 'efectivo'>('yape');
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!customerName.trim()) {
      setErrorMsg('Por favor ingresa tu nombre completo.');
      return;
    }

    if (!phone.trim() || phone.trim().length < 9) {
      setErrorMsg('Por favor ingresa un número de celular válido (9 dígitos).');
      return;
    }

    if (deliveryType === 'delivery' && !address.trim()) {
      setErrorMsg('Por favor ingresa tu dirección de entrega y referencia.');
      return;
    }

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

    window.open(whatsappUrl, '_blank');
    onOrderCompleted();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto p-4 flex items-center justify-center">
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-2xl border border-slate-100 z-10 animate-scale-in">
        
        {/* Cabecera */}
        <div className="flex items-center justify-between pb-3.5 border-b border-slate-100">
          <div>
            <h3 className="text-xl font-serif font-bold text-slate-900">
              Confirmar Pedido
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Conexión directa con la carretilla por WhatsApp
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {errorMsg && (
          <div className="mt-3.5 p-3 bg-red-50 text-red-600 rounded-xl text-xs font-semibold border border-red-200">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
          
          {/* Nombre */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Nombre de quien recibe *
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                required
                placeholder="Ej. Carlos Mendoza"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#E07A5F]/20 focus:border-[#E07A5F]"
              />
            </div>
          </div>

          {/* Teléfono */}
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
                className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#E07A5F]/20 focus:border-[#E07A5F]"
              />
            </div>
          </div>

          {/* Dirección */}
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
                  className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#E07A5F]/20 focus:border-[#E07A5F]"
                />
              </div>
            </div>
          )}

          {/* Selector de Método de Pago con Logos SVG */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Método de Pago
            </label>
            <div className="grid grid-cols-3 gap-2">
              
              <button
                type="button"
                onClick={() => setPaymentMethod('yape')}
                className={`py-2.5 px-2 rounded-xl transition cursor-pointer flex flex-col items-center justify-center gap-1 border ${
                  paymentMethod === 'yape'
                    ? 'border-[#742284] bg-purple-50 ring-2 ring-purple-500/20'
                    : 'border-slate-200 bg-white hover:bg-slate-50'
                }`}
              >
                <YapeLogo className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('plin')}
                className={`py-2.5 px-2 rounded-xl transition cursor-pointer flex flex-col items-center justify-center gap-1 border ${
                  paymentMethod === 'plin'
                    ? 'border-[#00A8B5] bg-cyan-50 ring-2 ring-cyan-500/20'
                    : 'border-slate-200 bg-white hover:bg-slate-50'
                }`}
              >
                <PlinLogo className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('efectivo')}
                className={`py-2.5 px-2 rounded-xl transition cursor-pointer flex flex-col items-center justify-center gap-1 border ${
                  paymentMethod === 'efectivo'
                    ? 'border-emerald-600 bg-emerald-50 ring-2 ring-emerald-500/20'
                    : 'border-slate-200 bg-white hover:bg-slate-50'
                }`}
              >
                <CashLogo className="w-4 h-4" />
              </button>

            </div>
          </div>

          {/* Resumen Total */}
          <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between text-xs mt-2">
            <span className="font-bold text-slate-600">Presupuesto a pagar:</span>
            <span className="text-base font-black text-[#E07A5F]">
              {formatCurrency(total)}
            </span>
          </div>

          {/* Botón WhatsApp */}
          <button
            type="submit"
            className="w-full mt-2 bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white py-3.5 px-4 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/25 transition cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>Enviar Pedido por WhatsApp</span>
          </button>
        </form>

        <div className="mt-3.5 text-center flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
          <span>Atención rápida sin intermediarios</span>
        </div>

      </div>
    </div>
  );
}
