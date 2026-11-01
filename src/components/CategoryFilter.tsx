import type { Category, CategoryId } from '../types/restaurant';
import { UtensilsCrossed, Flame, Fish, Sparkles, CupSoda } from 'lucide-react';

// Props que recibe este componente desde su parte (App.tsx)
interface CategoryFilterProps {
    categories: Category[];
    selectedCategory: CategoryId;
    onSelectCategory: (id: CategoryId) => void;
}

// Función pequeña para renderizar el icono SVG correcto según el texto
function renderCategoryIcon(iconName: string, isSelected: boolean) {
    const iconClass = `w-4 h-4 ${isSelected ? 'text-white' : 'text-brand-orange'}`;

    switch (iconName) {
        case 'UtensilsCrossed':
            return <UtensilsCrossed className={iconClass} />;
        case 'Flame':
            return <Flame className={iconClass} />;
        case 'Fish':
            return <Fish className={iconClass} />;
        case 'Sparkles':
            return <Sparkles className={iconClass} />;
        case 'CupSoda':
            return <CupSoda className={iconClass} />;
        default:
            return <UtensilsCrossed className={iconClass} />;
    }
}

export default function CategoryFilter({
    categories,
    selectedCategory,
    onSelectCategory,
}: CategoryFilterProps) {
    return (
        <div className="py-2">
            {/* Contenedor con scroll horizontal para celulares */}
        <div className="flex items-center gap-2.5 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((category) => {
                const isSelected = selectedCategory === category.id;

                return (
                    <button
                        key={category.id}
                        onClick={() => onSelectCategory(category.id)}
                        className={`
                            flex items-center gap-2 px-4 py-2.5 rounded-2xl font-semibold text-sm whitespace-nowrap transition-all duration-200 cursor-pointer
                            ${
                                isSelected
                                    ? 'bg-brand-red text-white shadow-md shadow-red-500/25 scale-105'
                                    : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200/80 shadow-sm'
                            }
            `}
            >
                {renderCategoryIcon(category.icon, isSelected)}
                <span>{category.name}</span>
            </button>
                );
            })}
        </div>
        </div>
);
}