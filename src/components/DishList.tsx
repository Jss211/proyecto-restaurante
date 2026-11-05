import type { Dish, CategoryId } from '../types/restaurant';
import DishCard from './DishCard';
import { Utensils } from 'lucide-react';

interface DishListProps {
  dishes: Dish[];
  selectedCategory: CategoryId;
  onAddToCart: (dish: Dish) => void;
}

export default function DishList({
  dishes,
  selectedCategory,
  onAddToCart,
}: DishListProps) {
  // Filtramos la lista según la pestaña activa. Si es 'todos', no filtramos nada.
  const filteredDishes = selectedCategory === 'todos'
    ? dishes
    : dishes.filter((dish) => dish.category === selectedCategory);

  // Si por alguna razón la categoría no tiene platos registrados, mostramos un aviso amigable
  if (filteredDishes.length === 0) {
    return (
      <div className="bg-white rounded-3xl p-10 text-center border border-dashed border-slate-300 max-w-md mx-auto my-8">
        <div className="w-12 h-12 bg-orange-100 text-brand-orange rounded-full flex items-center justify-center mx-auto mb-3">
          <Utensils className="w-6 h-6" />
        </div>
        <h3 className="font-bold text-slate-800 text-base">
          No hay platos en esta categoría
        </h3>
        <p className="text-slate-500 text-xs mt-1">
          Pronto agregaremos nuevas delicias al menú carretillero.
        </p>
      </div>
    );
  }

  return (
    // Cuadrícula responsive: 1 columna en celular para no apretar el contenido,
    // y 2 columnas a partir de tablet/computadora (md:) para aprovechar el ancho.
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
      {filteredDishes.map((dish) => (
        <DishCard
          key={dish.id}
          dish={dish}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
}
