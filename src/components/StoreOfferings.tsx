import { Flame, Fish, Bike, Award, Clock, ArrowRight } from 'lucide-react';

interface StoreOfferingsProps {
  onExploreMenu: () => void;
  onExploreAbout: () => void;
}

export default function StoreOfferings({
  onExploreMenu,
  onExploreAbout,
}: StoreOfferingsProps) {
  const offerings = [
    {
      title: 'Wok a Fuego Vivo (+300°C)',
      description:
        'Chaufas y aeropuertos salteados al instante al wok con ese toque ahumado que ninguna cocina casera puede replicar.',
      icon: Flame,
      color: 'from-orange-500/20 to-red-500/10 text-[#F27059] border-orange-500/30',
      badge: 'Chifa Tradicional',
    },
    {
      title: 'Pesca Fresca del Día',
      description:
        'Pescado fresco traído cada madrugada desde el terminal pesquero. Limón norteño, ají limo aromático y leche de tigre potente.',
      icon: Fish,
      color: 'from-cyan-500/20 to-blue-500/10 text-cyan-400 border-cyan-500/30',
      badge: 'Ceviche al Paso',
    },
    {
      title: 'Porciones de Barrio & Buena Yapa',
      description:
        'Servido como le gusta a la gente: platos bien despachados, canchita serrana recién tostada, camote dulce y crema de rocoto.',
      icon: Award,
      color: 'from-amber-500/20 to-yellow-500/10 text-amber-400 border-amber-500/30',
      badge: 'Generosidad',
    },
    {
      title: 'Delivery Térmico & Recojo',
      description:
        'Empaque especial diseñado para mantener el arroz bien caliente y los chicharrones crocantes hasta la puerta de tu casa.',
      icon: Bike,
      color: 'from-emerald-500/20 to-teal-500/10 text-emerald-400 border-emerald-500/30',
      badge: 'Llega Calientito',
    },
  ];

  return (
    // DEGRADADO CONTINUO SIN BORDES:
    // Fluidez total de color desde tonos ahumados cálidos hasta la base oscura,
    // complementado con esferas de luz ambiental (blur) para máxima profundidad.
    <section className="relative bg-gradient-to-b from-[#12161c] via-[#161214] to-slate-950 py-20 sm:py-28 px-6 sm:px-12 lg:px-16 overflow-hidden">
      
      {/* Resplandor ambiental de color cálido en el fondo (sin coste de GPU con gradientes radiales) */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-[radial-gradient(circle_at_center,rgba(234,88,12,0.12)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute bottom-10 -right-32 w-96 h-96 bg-[radial-gradient(circle_at_center,rgba(220,38,38,0.10)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Cabecera de la sección */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="w-8 h-[1.5px] bg-gradient-to-r from-transparent to-[#E07A5F]" />
            <span className="text-xs font-semibold tracking-[0.25em] text-[#E07A5F] uppercase">
              Lo Que Nos Diferencia
            </span>
            <span className="w-8 h-[1.5px] bg-gradient-to-l from-transparent to-[#E07A5F]" />
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl text-[#FDFBF7] tracking-tight">
            La Experiencia de la Carretilla
          </h2>
          <p className="mt-4 text-slate-400 text-sm sm:text-base font-light leading-relaxed">
            Combinamos la rapidez del sabor callejero con ingredientes frescos de primera calidad y protocolos rigurosos de higiene.
          </p>
        </div>

        {/* Cuadrícula de 4 Tarjetas de Servicios con Iconos SVG */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {offerings.map((item) => {
            const IconComponent = item.icon;
            return (
              <div
                key={item.title}
                className="bg-slate-950/60 rounded-3xl p-8 border border-white/10 hover:border-[#E07A5F]/40 transition-all duration-300 group flex flex-col justify-between shadow-xl shadow-black/20"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className={`p-4 rounded-2xl bg-gradient-to-br ${item.color} border shadow-lg`}>
                      <IconComponent className="w-7 h-7" />
                    </div>

                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 bg-white/5 px-3 py-1 rounded-full border border-white/10">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl font-bold text-white group-hover:text-[#F27059] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-slate-400 text-sm font-light leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-2 text-xs text-slate-400">
                  <Clock className="w-3.5 h-3.5 text-[#E07A5F]" />
                  <span>Preparado al instante frente a tus ojos</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Franja promocional en degradado gastronómico */}
        <div className="mt-16 p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-slate-950 via-[#211411] to-slate-950 border border-[#E07A5F]/30 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <span className="text-xs font-bold text-[#F27059] tracking-widest uppercase block mb-1">
              ¿Listo para ordenar?
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-white">
              Arma tu presupuesto en soles en nuestra carta digital
            </h3>
            <p className="text-slate-400 text-sm mt-1 max-w-xl font-light">
              Selecciona tus platos, agrega indicaciones especiales (sin cebolla, bastante crema) y envía tu pedido directo al WhatsApp.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto flex-shrink-0">
            <button
              onClick={onExploreMenu}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-gradient-to-r from-[#E07A5F] to-orange-600 hover:from-orange-600 hover:to-red-600 active:scale-95 text-white font-bold text-sm px-7 py-3.5 rounded-2xl shadow-lg shadow-orange-500/25 transition-all cursor-pointer whitespace-nowrap"
            >
              <span>Ver Carta y Precios</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onExploreAbout}
              className="w-full sm:w-auto inline-flex items-center justify-center text-slate-300 hover:text-white text-xs uppercase tracking-wider py-3 px-5 rounded-2xl border border-white/15 hover:border-white/30 transition cursor-pointer"
            >
              Conocer Historia
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
