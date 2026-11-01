import { Flame, Bike, Clock, Sparkles } from 'lucide-react';

export default function Header() {
    return (
        <header className="relative bg-gradient-to-r from-red-600 via-brand-red to-orange-500 text-white shadow-lg">
            <div className="max-w-4xl mx-auto px-4 py-8 sm:py-10">

                {/* Etiqueta superior */}
                <div className="inline-flex items-center gap-1.5 bg-black/25 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-yellow-300 mb-3 border border-yellow-400/30">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Sabor carretillero auténtico</span>
                </div>

                {/* Título Principal */}
                <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-white/10 rounded-2xl backdrop-blur-md border border-white/20">
                        <Flame className="w-8 h-8 text-yellow-300" />
                    </div>
                <div>

                <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
                    El Chino Marino
                </h1>
                <p className="text-red-100 text-sm sm:text-base font-medium">
                    Chifa al Wok & Ceviche Carretillero
                </p>
            </div>
            </div>

            {/* Badges de Información: Estado, Delivery y Horario */}
            <div className="mt-6 flex flex-wrap gap-2 text-xs font-semibold">

                {/* Badge: Abierto */}
                <div className="flex items-center gap-1.5 bg-emerald-500/20 text-emerald-100 border border-emerald-400/30 px-3 py-1.5 rounded-xl backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Abierto hoy</span>
                </div>

                {/* Badge: Delivery */}
                <div className="flex items-center gap-1.5 bg-white/15 text-white border border-white/20 px-3 py-1.5 rounded-xl backdrop-blur-sm">
                <Bike className="w-3.5 h-3.5 text-yellow-300" />
                <span>Delivery & Retiro en puesto</span>
                </div>

                {/* Badge: Horario */}
                <div className="flex items-center gap-1.5 bg-white/15 text-white border border-white/20 px-3 py-1.5 rounded-xl backdrop-blur-sm">
                <Clock className="w-3.5 h-3.5 text-yellow-300" />
                <span>11:00 AM - 10:00 PM</span>
                </div>

            </div>

            </div>
        </header>
    );
}