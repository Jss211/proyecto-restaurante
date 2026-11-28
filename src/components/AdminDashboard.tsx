import { useState } from 'react';
import type { Dish, CategoryId } from '../types/restaurant';
import { CATEGORIES } from '../data/mockDishes';
import { formatCurrency } from '../utils/format';
import {
  ShieldCheck,
  Plus,
  Trash2,
  Check,
  RotateCcw,
  Search,
  Sparkles,
  ArrowLeft,
  X,
  AlertCircle
} from 'lucide-react';

interface AdminDashboardProps {
  dishes: Dish[];
  onUpdateDish: (dish: Dish) => void;
  onAddDish: (dish: Dish) => void;
  onDeleteDish: (dishId: string) => void;
  onResetDishes: () => void;
  onExitAdmin: () => void;
}

export default function AdminDashboard({
  dishes,
  onUpdateDish,
  onAddDish,
  onDeleteDish,
  onResetDishes,
  onExitAdmin,
}: AdminDashboardProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('todos');
  const [editingPriceId, setEditingPriceId] = useState<string | null>(null);
  const [tempPrice, setTempPrice] = useState<string>('');

  // Modal para agregar plato nuevo
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newDishName, setNewDishName] = useState('');
  const [newDishDesc, setNewDishDesc] = useState('');
  const [newDishPrice, setNewDishPrice] = useState('');
  const [newDishCategory, setNewDishCategory] = useState<CategoryId>('chifa');
  const [newDishImage, setNewDishImage] = useState('');
  const [newDishPopular, setNewDishPopular] = useState(false);

  // Filtro de búsqueda y categoría
  const filteredDishes = dishes.filter((dish) => {
    const matchesCategory =
      selectedCategory === 'todos' || dish.category === selectedCategory;
    const matchesSearch =
      dish.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dish.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Métricas rápidas
  const totalDishes = dishes.length;
  const availableDishes = dishes.filter((d) => d.isAvailable).length;
  const outOfStockDishes = totalDishes - availableDishes;
  const popularDishes = dishes.filter((d) => d.popular).length;

  // Manejo de cambio de disponibilidad
  const handleToggleAvailability = (dish: Dish) => {
    onUpdateDish({
      ...dish,
      isAvailable: !dish.isAvailable,
    });
  };

  // Manejo de cambio de "Top / Popular"
  const handleTogglePopular = (dish: Dish) => {
    onUpdateDish({
      ...dish,
      popular: !dish.popular,
    });
  };

  // Iniciar edición de precio
  const handleStartEditPrice = (dish: Dish) => {
    setEditingPriceId(dish.id);
    setTempPrice(dish.price.toString());
  };

  // Guardar nuevo precio
  const handleSavePrice = (dish: Dish) => {
    const parsed = parseFloat(tempPrice);
    if (!isNaN(parsed) && parsed > 0) {
      onUpdateDish({
        ...dish,
        price: parsed,
      });
    }
    setEditingPriceId(null);
  };

  // Guardar plato nuevo
  const handleCreateDish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDishName.trim() || !newDishPrice) return;

    const parsedPrice = parseFloat(newDishPrice);
    if (isNaN(parsedPrice) || parsedPrice <= 0) return;

    const defaultImage =
      newDishImage.trim() ||
      'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&auto=format&fit=crop&q=70';

    const newDish: Dish = {
      id: `custom-${Date.now()}`,
      name: newDishName.trim(),
      description: newDishDesc.trim() || 'Especialidad preparada al instante al estilo El Chino Marino.',
      price: parsedPrice,
      category: newDishCategory === 'todos' ? 'chifa' : newDishCategory,
      image: defaultImage,
      isAvailable: true,
      popular: newDishPopular,
    };

    onAddDish(newDish);

    // Limpiar formulario y cerrar
    setNewDishName('');
    setNewDishDesc('');
    setNewDishPrice('');
    setNewDishImage('');
    setNewDishPopular(false);
    setIsAddModalOpen(false);
  };

  return (
    <div className="pt-24 pb-20 px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto animate-fade-in text-slate-100">
      
      {/* 1. Barra superior de navegación y título del panel */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-white/10 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-400 text-xs font-bold tracking-wider uppercase mb-2">
            <ShieldCheck className="w-4 h-4" />
            <span>Panel de Administración · Dueño</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#FDFBF7]">
            Gestión de Carta & Precios en Tiempo Real
          </h1>
          <p className="text-slate-400 text-xs sm:text-sm font-light mt-1">
            Cualquier cambio que realices aquí se actualizará de inmediato para tus clientes.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-[#E07A5F] to-orange-600 hover:from-orange-600 hover:to-red-600 text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-xl shadow-lg shadow-orange-500/20 transition cursor-pointer"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>Agregar Plato</span>
          </button>

          <button
            onClick={onExitAdmin}
            className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl border border-white/10 transition cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Ver Web como Cliente</span>
          </button>
        </div>
      </div>

      {/* 2. Tarjetas de Métricas de la Carta */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/10">
          <span className="text-xs text-slate-400 block mb-1">Total de Platos</span>
          <span className="font-sans font-black text-2xl sm:text-3xl text-white">{totalDishes}</span>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/10">
          <span className="text-xs text-emerald-400 block mb-1">Disponibles para Pedir</span>
          <span className="font-sans font-black text-2xl sm:text-3xl text-emerald-400">{availableDishes}</span>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/10">
          <span className="text-xs text-rose-400 block mb-1">Agotados / Pausados</span>
          <span className="font-sans font-black text-2xl sm:text-3xl text-rose-400">{outOfStockDishes}</span>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/10">
          <span className="text-xs text-amber-400 block mb-1">Especialidades Top</span>
          <span className="font-sans font-black text-2xl sm:text-3xl text-amber-400">{popularDishes}</span>
        </div>
      </div>

      {/* 3. Filtros y Búsqueda */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-6">
        
        {/* Buscador */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar plato por nombre..."
            className="w-full pl-10 pr-4 py-2 bg-slate-900/80 border border-white/10 rounded-xl text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#E07A5F]"
          />
        </div>

        {/* Categorías */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-[#E07A5F] text-white shadow-xs'
                  : 'bg-slate-900/70 text-slate-400 hover:text-white border border-white/5'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

      </div>

      {/* 4. Lista de Platos para Gestión Rápida */}
      <div className="space-y-3">
        {filteredDishes.length === 0 ? (
          <div className="text-center py-12 bg-slate-900/40 rounded-3xl border border-dashed border-white/10">
            <AlertCircle className="w-8 h-8 text-slate-500 mx-auto mb-2" />
            <p className="text-slate-400 text-sm">No se encontraron platos con ese criterio.</p>
          </div>
        ) : (
          filteredDishes.map((dish) => {
            const isEditingPrice = editingPriceId === dish.id;

            return (
              <div
                key={dish.id}
                className={`flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-2xl border transition-all ${
                  dish.isAvailable
                    ? 'bg-slate-900/60 border-white/10 hover:border-white/20'
                    : 'bg-slate-950/80 border-rose-500/20 opacity-75'
                }`}
              >
                {/* Lado Izquierdo: Foto y Datos */}
                <div className="flex items-center gap-4 min-w-0 flex-1">
                  <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden bg-slate-800 flex-shrink-0">
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className="w-full h-full object-cover"
                    />
                    {!dish.isAvailable && (
                      <div className="absolute inset-0 bg-black/75 flex items-center justify-center">
                        <span className="text-[9px] font-black uppercase tracking-wider text-rose-400">
                          Agotado
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md bg-white/5 text-[#E07A5F] border border-white/5">
                        {dish.category}
                      </span>
                      {dish.popular && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-md">
                          <Sparkles className="w-2.5 h-2.5" />
                          <span>Top</span>
                        </span>
                      )}
                    </div>
                    <h3 className="text-sm sm:text-base font-bold text-white mt-1 truncate">
                      {dish.name}
                    </h3>
                    <p className="text-xs text-slate-400 font-light truncate max-w-md mt-0.5">
                      {dish.description}
                    </p>
                  </div>
                </div>

                {/* Lado Derecho: Controles de Precio, Estado y Acciones */}
                <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 w-full sm:w-auto justify-between sm:justify-end border-t sm:border-t-0 pt-3 sm:pt-0 border-white/5">
                  
                  {/* Edición de Precio */}
                  <div className="flex items-center gap-1.5">
                    {isEditingPrice ? (
                      <div className="flex items-center gap-1">
                        <span className="text-xs text-slate-400">S/.</span>
                        <input
                          type="number"
                          step="0.50"
                          value={tempPrice}
                          onChange={(e) => setTempPrice(e.target.value)}
                          className="w-20 px-2 py-1 bg-slate-800 border border-amber-500/50 rounded-lg text-xs font-bold text-white focus:outline-none"
                          autoFocus
                        />
                        <button
                          onClick={() => handleSavePrice(dish)}
                          className="p-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg transition"
                          title="Guardar precio"
                        >
                          <Check className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => setEditingPriceId(null)}
                          className="p-1.5 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition"
                          title="Cancelar"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => handleStartEditPrice(dish)}
                        className="text-left group cursor-pointer px-2.5 py-1 rounded-lg hover:bg-white/5 transition"
                        title="Haz clic para cambiar el precio"
                      >
                        <span className="text-[10px] text-slate-400 block uppercase">Precio</span>
                        <span className="text-sm sm:text-base font-black text-amber-400 group-hover:underline">
                          {formatCurrency(dish.price)}
                        </span>
                      </button>
                    )}
                  </div>

                  {/* Interruptor de Disponibilidad (Switch Rápido) */}
                  <button
                    onClick={() => handleToggleAvailability(dish)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold tracking-wide transition cursor-pointer flex items-center gap-1.5 ${
                      dish.isAvailable
                        ? 'bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/25'
                        : 'bg-rose-500/15 border border-rose-500/30 text-rose-400 hover:bg-rose-500/25'
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        dish.isAvailable ? 'bg-emerald-400' : 'bg-rose-400'
                      }`}
                    />
                    <span>{dish.isAvailable ? 'Disponible' : 'Agotado'}</span>
                  </button>

                  {/* Botón de Marcar / Desmarcar como Top */}
                  <button
                    onClick={() => handleTogglePopular(dish)}
                    className={`p-2 rounded-xl border transition cursor-pointer ${
                      dish.popular
                        ? 'bg-amber-500/20 border-amber-500/40 text-amber-300'
                        : 'bg-slate-800/80 border-white/5 text-slate-400 hover:text-white'
                    }`}
                    title={dish.popular ? 'Quitar de Top' : 'Destacar como Top'}
                  >
                    <Sparkles className="w-4 h-4" />
                  </button>

                  {/* Eliminar Plato */}
                  <button
                    onClick={() => {
                      if (confirm(`¿Seguro que deseas eliminar "${dish.name}" de la carta?`)) {
                        onDeleteDish(dish.id);
                      }
                    }}
                    className="p-2 rounded-xl bg-slate-800 hover:bg-rose-600/30 text-slate-400 hover:text-rose-400 border border-white/5 transition cursor-pointer"
                    title="Eliminar plato"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                </div>
              </div>
            );
          })
        )}
      </div>

      {/* 5. Pie del Panel con botón de restablecer datos demo */}
      <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
        <p>Los cambios se guardan localmente de forma persistente y están listos para sincronizarse con Supabase / PostgreSQL.</p>
        <button
          onClick={() => {
            if (confirm('¿Restablecer la carta a los platos originales del restaurante?')) {
              onResetDishes();
            }
          }}
          className="inline-flex items-center gap-1.5 text-slate-400 hover:text-amber-400 transition cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Restablecer Menú Original</span>
        </button>
      </div>

      {/* 6. Modal para Agregar Nuevo Plato */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-slate-900 border border-white/10 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl relative">
            <button
              onClick={() => setIsAddModalOpen(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white p-1 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-serif text-2xl text-white mb-1">
              Agregar Nuevo Plato a la Carta
            </h3>
            <p className="text-slate-400 text-xs mb-6 font-light">
              Ingresa los detalles para que tus clientes puedan pedirlo de inmediato.
            </p>

            <form onSubmit={handleCreateDish} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                  Nombre del Plato *
                </label>
                <input
                  type="text"
                  required
                  value={newDishName}
                  onChange={(e) => setNewDishName(e.target.value)}
                  placeholder="Ej: Chaufa Especial con Mariscos"
                  className="w-full px-3.5 py-2.5 bg-slate-800 border border-white/10 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#E07A5F]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                    Precio (S/.) *
                  </label>
                  <input
                    type="number"
                    step="0.50"
                    required
                    value={newDishPrice}
                    onChange={(e) => setNewDishPrice(e.target.value)}
                    placeholder="18.00"
                    className="w-full px-3.5 py-2.5 bg-slate-800 border border-white/10 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#E07A5F]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                    Categoría *
                  </label>
                  <select
                    value={newDishCategory}
                    onChange={(e) => setNewDishCategory(e.target.value as CategoryId)}
                    className="w-full px-3.5 py-2.5 bg-slate-800 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-[#E07A5F]"
                  >
                    <option value="chifa">Chifas</option>
                    <option value="ceviche">Ceviches</option>
                    <option value="combos">Combinados</option>
                    <option value="bebidas">Bebidas</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                  Descripción
                </label>
                <textarea
                  rows={2}
                  value={newDishDesc}
                  onChange={(e) => setNewDishDesc(e.target.value)}
                  placeholder="Detalla los ingredientes frescos o el tipo de preparación..."
                  className="w-full px-3.5 py-2 bg-slate-800 border border-white/10 rounded-xl text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#E07A5F]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                  URL de Imagen (Opcional)
                </label>
                <input
                  type="url"
                  value={newDishImage}
                  onChange={(e) => setNewDishImage(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-3.5 py-2 bg-slate-800 border border-white/10 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#E07A5F]"
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="popularCheck"
                  checked={newDishPopular}
                  onChange={(e) => setNewDishPopular(e.target.checked)}
                  className="w-4 h-4 rounded text-orange-600 focus:ring-0 bg-slate-800 border-white/10 cursor-pointer"
                />
                <label htmlFor="popularCheck" className="text-xs text-slate-300 cursor-pointer">
                  Marcar como plato estrella (Top / Más pedido)
                </label>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 text-xs font-bold text-slate-400 hover:text-white transition"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="bg-[#E07A5F] hover:bg-orange-600 text-white font-bold text-xs sm:text-sm px-6 py-2.5 rounded-xl transition shadow-lg shadow-orange-500/20 cursor-pointer"
                >
                  Guardar Plato
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
