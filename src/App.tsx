import { useState } from "react";
import Header from "./components/Header";
import CategoryFilter from "./components/CategoryFilter";
import { CATEGORIES } from "./data/mockDishes";
import type { CategoryId } from "./types/restaurant";

export default function App() {
  // Estado para saber que categoria tiene seleccionada el usuario
  const [selectCategory, setSelectCategory] = useState<CategoryId>("todos");

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      {/* Cabecera */}
      <Header />

      {/* Contenido principal */}
      <main className="flex-1 max-w-4xl mx-auto px-4 py-6">
      
      {/* Barra de filtro de categorias */}
      <section className="mb-6">
        <h2 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">
          Nuestra Carta
        </h2>
        <CategoryFilter
          categories={CATEGORIES}
          selectedCategory={selectCategory}
          onSelectCategory={setSelectCategory}
        />
      </section>

      {/* Texto temporal para comprobar que el click funciona */}
      <div className="p-4 bg-white rounded-2xl border-slate-200 text-center text-slate-600">
        Categoría activa actual: <span className="font-bold text-brand-red uppercarse"> {selectCategory}</span>
      </div>

    </main>
    </div>
  );
}