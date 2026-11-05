import { ShoppingBag } from 'lucide-react';
import { formatCurrency } from '../utils/format';

interface CartFloatingButtonProps {
  totalItems: number;
  total: number;
  onClick: () => void;
}

export default function CartFloatingButton({
  totalItems,
  total,
  onClick,
}: CartFloatingButtonProps) {
  // Si no hay productos seleccionados, no estorbamos la pantalla
  if (totalItems === 0) return null;

  return (
    // Botón flotante fijado en la parte inferior de la pantalla para fácil acceso con el pulgar en móviles
    <div className="fixed bottom-4 left-0 right-0 z-40 px-4 max-w-xl mx-auto pointer-events-none">
      <button
        onClick={onClick}
        className="pointer-events-auto w-full bg-slate-900 hover:bg-black active:scale-[0.98] text-white p-4 rounded-2xl shadow-xl shadow-slate-900/30 flex items-center justify-between transition-all duration-200 cursor-pointer border border-white/10"
      >
        {/* Lado izquierdo: Icono con contador */}
        <div className="flex items-center gap-3">
          <div className="relative p-2 bg-white/10 rounded-xl">
            <ShoppingBag className="w-5 h-5 text-yellow-300" />
            <span className="absolute -top-1.5 -right-1.5 bg-brand-red text-white text-[11px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-slate-900">
              {totalItems}
            </span>
          </div>
          <div className="text-left">
            <span className="font-extrabold text-sm block">Ver mi pedido</span>
            <span className="text-[11px] text-slate-400 font-medium">
              Calculadora de presupuesto
            </span>
          </div>
        </div>

        {/* Lado derecho: Monto Total */}
        <div className="text-right bg-white/10 px-3.5 py-1.5 rounded-xl border border-white/10">
          <span className="text-xs text-slate-300 block font-medium">Total</span>
          <span className="text-base font-black text-yellow-300">
            {formatCurrency(total)}
          </span>
        </div>
      </button>
    </div>
  );
}
