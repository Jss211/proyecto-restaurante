import type { Dish } from '../types/restaurant';
import { formatCurrency } from '../utils/format';
import { Plus, Sparkles } from 'lucide-react';

interface DishCardProps {
  dish: Dish;
  onAddToCart: (dish: Dish) => void;
}

export default function DishCard({ dish, onAddToCart }: DishCardProps) {
  return (
    <article className="group bg-white rounded-3xl p-3 sm:p-4 border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow duration-200 flex gap-3.5 sm:gap-4 relative overflow-hidden">
      
      {/* Contenedor de imagen optimizado */}
      <div className="relative w-28 h-28 sm:w-32 sm:h-32 flex-shrink-0 rounded-2xl overflow-hidden bg-slate-100">
        <img
          src={dish.image}
          alt={dish.name}
          width={128}
          height={128}
          loading="lazy"
          decoding="async" // Procesa la imagen en segundo plano sin bloquear la interacción
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />

        {dish.popular && (
          <span className="absolute top-2 left-2 inline-flex items-center gap-1 bg-amber-500 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full shadow-xs tracking-wide uppercase">
            <Sparkles className="w-2.5 h-2.5" />
            Top
          </span>
        )}
      </div>

      {/* Información del plato */}
      <div className="flex-1 flex flex-col justify-between min-w-0">
        <div>
          <h3 className="font-bold text-slate-900 text-base sm:text-lg leading-snug line-clamp-1">
            {dish.name}
          </h3>
          <p className="text-slate-500 text-xs sm:text-sm mt-1 line-clamp-2 leading-relaxed">
            {dish.description}
          </p>
        </div>

        {/* Fila de precio y botón de agregar */}
        <div className="flex items-center justify-between mt-3 pt-2 border-t border-slate-100">
          <div>
            <span className="text-[11px] font-semibold text-slate-400 block uppercase tracking-wider">
              Precio
            </span>
            <span className="text-base sm:text-lg font-black text-brand-red">
              {formatCurrency(dish.price)}
            </span>
          </div>

          <button
            onClick={() => onAddToCart(dish)}
            disabled={!dish.isAvailable}
            aria-label={`Agregar ${dish.name} al pedido`}
            className={`
              inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl font-bold text-xs sm:text-sm transition-all duration-150 cursor-pointer shadow-xs
              ${
                dish.isAvailable
                  ? 'bg-brand-orange hover:bg-orange-600 active:scale-95 text-white shadow-orange-500/20'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }
            `}
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>{dish.isAvailable ? 'Pedir' : 'Agotado'}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
