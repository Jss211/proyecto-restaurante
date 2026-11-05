import type { CartItem, DeliveryType } from '../types/restaurant';
import { formatCurrency } from '../utils/format';
import { X, Trash2, Plus, Minus, Bike, Store, ArrowRight, MessageSquare } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  deliveryType: DeliveryType;
  onSetDeliveryType: (type: DeliveryType) => void;
  onUpdateQuantity: (dishId: string, delta: number) => void;
  onRemoveItem: (dishId: string) => void;
  onUpdateItemNotes: (dishId: string, notes: string) => void;
  onProceedToCheckout: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  subtotal,
  deliveryFee,
  total,
  deliveryType,
  onSetDeliveryType,
  onUpdateQuantity,
  onRemoveItem,
  onUpdateItemNotes,
  onProceedToCheckout,
}: CartDrawerProps) {
  // Si no está abierto, no renderizamos nada para mantener el DOM liviano
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Fondo oscuro traslúcido para enfocar la atención en el carrito */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col">
          
          {/* Cabecera del Carrito */}
          <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
            <div>
              <h2 className="text-lg font-black text-slate-900">Tu Pedido</h2>
              <p className="text-xs text-slate-500">
                {items.length === 0 ? 'Carrito vacío' : `${items.length} plato(s) en lista`}
              </p>
            </div>
            <button
              onClick={onClose}
              aria-label="Cerrar pedido"
              className="p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-white transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Selector de Modalidad: Delivery vs Recoger en carretilla */}
          <div className="p-4 border-b border-slate-100 bg-white">
            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
              ¿Cómo deseas recibir tu comida?
            </label>
            <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1 rounded-2xl">
              <button
                type="button"
                onClick={() => onSetDeliveryType('delivery')}
                className={`
                  flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer
                  ${
                    deliveryType === 'delivery'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-500 hover:text-slate-700'
                  }
                `}
              >
                <Bike className="w-4 h-4 text-brand-orange" />
                <span>Delivery ({formatCurrency(4.00)})</span>
              </button>

              <button
                type="button"
                onClick={() => onSetDeliveryType('pickup')}
                className={`
                  flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer
                  ${
                    deliveryType === 'pickup'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-500 hover:text-slate-700'
                  }
                `}
              >
                <Store className="w-4 h-4 text-emerald-600" />
                <span>En puesto (Gratis)</span>
              </button>
            </div>
          </div>

          {/* Lista de Platos en el Carrito */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 divide-y divide-slate-100">
            {items.length === 0 ? (
              <div className="py-16 text-center text-slate-400">
                <Store className="w-12 h-12 mx-auto mb-2 text-slate-300 stroke-1" />
                <p className="text-sm font-medium">Aún no has agregado ningún plato</p>
                <p className="text-xs text-slate-400 mt-1">
                  Elige un delicioso chifa o ceviche de la carta.
                </p>
              </div>
            ) : (
              items.map((item) => (
                <div key={item.dish.id} className="pt-3 first:pt-0">
                  <div className="flex gap-3 items-center">
                    {/* Imagen mini del plato */}
                    <img
                      src={item.dish.image}
                      alt={item.dish.name}
                      className="w-14 h-14 rounded-xl object-cover bg-slate-100 flex-shrink-0"
                    />

                    {/* Nombre y precio unitario */}
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-bold text-slate-900 truncate">
                        {item.dish.name}
                      </h4>
                      <span className="text-xs font-semibold text-brand-red">
                        {formatCurrency(item.dish.price * item.quantity)}
                      </span>
                    </div>

                    {/* Controles de cantidad (+ / - / eliminar) */}
                    <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl">
                      <button
                        onClick={() => onUpdateQuantity(item.dish.id, -1)}
                        className="p-1 text-slate-600 hover:bg-white rounded-lg transition cursor-pointer"
                        aria-label="Restar una unidad"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-6 text-center text-xs font-bold text-slate-800">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item.dish.id, 1)}
                        className="p-1 text-slate-600 hover:bg-white rounded-lg transition cursor-pointer"
                        aria-label="Sumar una unidad"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Botón de quitar plato */}
                    <button
                      onClick={() => onRemoveItem(item.dish.id)}
                      className="p-1.5 text-slate-300 hover:text-red-500 transition cursor-pointer"
                      title="Eliminar plato"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Campo opcional para notas del cliente (ej. sin cebolla) */}
                  <div className="mt-2 flex items-center gap-1.5 bg-slate-50 px-2.5 py-1.5 rounded-xl border border-slate-100">
                    <MessageSquare className="w-3 h-3 text-slate-400 flex-shrink-0" />
                    <input
                      type="text"
                      placeholder="Indicación (ej: bien picante, sin cebolla china)..."
                      value={item.notes || ''}
                      onChange={(e) => onUpdateItemNotes(item.dish.id, e.target.value)}
                      className="w-full text-[11px] bg-transparent outline-none text-slate-700 placeholder:text-slate-400"
                    />
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Pie del Carrito: Calculadora de Presupuesto y Botón Final */}
          {items.length > 0 && (
            <div className="p-4 sm:p-5 border-t border-slate-100 bg-slate-50 space-y-3">
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-slate-500">
                  <span>Subtotal comida</span>
                  <span>{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>Envío por Delivery</span>
                  <span>
                    {deliveryFee > 0 ? formatCurrency(deliveryFee) : 'Gratis'}
                  </span>
                </div>
                <div className="flex justify-between text-base font-black text-slate-900 pt-2 border-t border-slate-200">
                  <span>Presupuesto Total</span>
                  <span className="text-brand-red">{formatCurrency(total)}</span>
                </div>
              </div>

              <button
                onClick={onProceedToCheckout}
                className="w-full bg-brand-red hover:bg-red-700 active:scale-[0.98] text-white py-3.5 px-4 rounded-2xl font-black text-sm flex items-center justify-center gap-2 shadow-lg shadow-red-600/25 transition cursor-pointer"
              >
                <span>Confirmar y Enviar Pedido</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
