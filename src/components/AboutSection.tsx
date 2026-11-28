import { Flame, Fish, Award, Sparkles, ChefHat, HeartHandshake, ArrowRight } from 'lucide-react';

interface AboutSectionProps {
  onExploreMenu?: () => void;
}

export default function AboutSection({ onExploreMenu }: AboutSectionProps) {
  return (
    <section id="nosotros" className="relative py-20 sm:py-28 bg-gradient-to-b from-slate-950 via-[#0B1019] via-[#0E1522] to-slate-950 text-slate-100 overflow-hidden">
      
      {/* Resplandores ambientales optimizados con gradientes radiales (0 coste de renderizado GPU) */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[radial-gradient(circle_at_center,rgba(224,122,95,0.12)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute top-10 -left-20 w-96 h-96 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.08)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute bottom-10 -right-20 w-96 h-96 bg-[radial-gradient(circle_at_center,rgba(245,158,11,0.08)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 relative z-10">
        
        {/* 1. Cabecera de la sección estilo editorial contemporáneo */}
        <div className="max-w-3xl mx-auto text-center mb-16 sm:mb-20">
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="w-8 h-[1px] bg-[#E07A5F]" />
            <span className="text-xs font-semibold tracking-[0.25em] text-[#E07A5F] uppercase">
              Nuestra Esencia
            </span>
            <span className="w-8 h-[1px] bg-[#E07A5F]" />
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-[#FDFBF7] tracking-tight">
            Tradición del Wok & Frescura del Mar
          </h2>
          <p className="mt-4 text-slate-400 text-sm sm:text-base font-light leading-relaxed max-w-2xl mx-auto">
            La autenticidad de la carretilla tradicional limeña elevada con técnica, pasión y el respeto absoluto por el producto recién salido del mar y del fuego.
          </p>
        </div>

        {/* 2. Composición Dividida (Storytelling + Visual de Cocina) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center mb-20 sm:mb-24">
          
          {/* Columna Izquierda: Historia & Métricas de Barrio (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-[#E07A5F] text-xs font-semibold tracking-wide">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Sabor Carretillero Auténtico</span>
            </div>

            <h3 className="font-serif text-2xl sm:text-4xl text-[#FDFBF7] font-normal leading-snug">
              Donde el fuego de <span className="italic text-[#E07A5F]">más de 300°C</span> saluda a la brisa marina.
            </h3>

            <p className="text-slate-300 text-sm sm:text-base font-light leading-relaxed">
              Nacimos en el corazón del barrio con una convicción clara: la verdadera comida peruana no necesita manteles blancos para ser inolvidable. Vive en el sonido del salteado, en el humo del kion y la cebolla china dorándose al instante, y en la frescura del pescado cortado en su momento justo.
            </p>

            <p className="text-slate-400 text-sm sm:text-base font-light leading-relaxed">
              En <strong className="text-white font-semibold">El Chino Marino</strong> no existen salsas recalentadas ni precocidos. Cada chaufa y aeropuerto vuela por el wok de hierro cuando tú lo pides, y cada porción de ceviche se baña en leche de tigre al minuto, conservando la textura crocante del pescado.
            </p>

            {/* Cuadrícula de 3 Métricas de Orgullo Culinario (Números limpios y bien ordenados) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-4">
              
              {/* Métrica 1: Fuego vivo */}
              <div className="flex flex-col justify-between p-4 sm:p-5 rounded-2xl bg-slate-900/60 border border-white/10 hover:border-[#E07A5F]/40 transition-all duration-300 group">
                <div>
                  <span className="text-[10px] font-sans font-bold tracking-widest text-[#E07A5F] uppercase block mb-1">
                    Temperatura Wok
                  </span>
                  <span className="font-sans font-extrabold text-2xl sm:text-3xl text-white tracking-tight group-hover:text-[#E07A5F] transition-colors">
                    +300°C
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-light leading-relaxed mt-2.5">
                  Fuego vivo para el auténtico toque ahumado chifero.
                </p>
              </div>

              {/* Métrica 2: Pesca del día */}
              <div className="flex flex-col justify-between p-4 sm:p-5 rounded-2xl bg-slate-900/60 border border-white/10 hover:border-cyan-500/40 transition-all duration-300 group">
                <div>
                  <span className="text-[10px] font-sans font-bold tracking-widest text-cyan-400 uppercase block mb-1">
                    Terminal Pesquero
                  </span>
                  <span className="font-sans font-extrabold text-2xl sm:text-3xl text-white tracking-tight group-hover:text-cyan-400 transition-colors">
                    04:30 AM
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-light leading-relaxed mt-2.5">
                  Selección de pesca fresca cada amanecer en el muelle.
                </p>
              </div>

              {/* Métrica 3: Preparación */}
              <div className="flex flex-col justify-between p-4 sm:p-5 rounded-2xl bg-slate-900/60 border border-white/10 hover:border-amber-500/40 transition-all duration-300 group">
                <div>
                  <span className="text-[10px] font-sans font-bold tracking-widest text-amber-400 uppercase block mb-1">
                    Transparencia Total
                  </span>
                  <span className="font-sans font-extrabold text-2xl sm:text-3xl text-white tracking-tight group-hover:text-amber-400 transition-colors">
                    100%
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-light leading-relaxed mt-2.5">
                  Preparación al instante y visible frente a tus ojos.
                </p>
              </div>

            </div>

          </div>

          {/* Columna Derecha: Fotografía Limpia de Alta Cocina y Wok (5 cols) */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-slate-900/60 shadow-2xl group">
              <img
                src="/images/hero/hero-wok.jpg"
                alt="Wok a fuego vivo en El Chino Marino"
                className="w-full h-80 sm:h-96 object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

              {/* Contenido inferior limpio sobre la foto */}
              <div className="absolute bottom-0 inset-x-0 p-6 sm:p-7 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#E07A5F] uppercase tracking-wider mb-1.5">
                  <ChefHat className="w-4 h-4" />
                  <span>Maestría del Fuego</span>
                </div>
                <h4 className="font-serif text-lg sm:text-xl text-white font-normal leading-snug">
                  El secreto está en el golpe de calor vivo y la muñeca del salteador.
                </h4>
              </div>
            </div>
          </div>

        </div>

        {/* 3. Cuadrícula de 3 Pilares con Glassmorphism Oscuro */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-20">
          
          {/* Pilar 1: Wok a Fuego Vivo */}
          <div className="group bg-slate-900/40 hover:bg-slate-900/80 backdrop-blur-sm rounded-3xl p-8 border border-white/10 hover:border-orange-500/30 transition-all duration-300 hover:-translate-y-1.5 shadow-lg">
            <div className="w-14 h-14 bg-gradient-to-br from-red-500/20 to-orange-500/20 text-[#E07A5F] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-inner">
              <Flame className="w-7 h-7" />
            </div>
            <h3 className="font-serif text-2xl font-normal text-white mb-3">
              Wok a Fuego Vivo
            </h3>
            <p className="text-slate-400 text-sm font-light leading-relaxed">
              Arroces chaufas y aeropuertos salteados al instante a más de 300°C en wok de hierro para lograr ese inconfundible ahumado callejero que conquista a todos.
            </p>
          </div>

          {/* Pilar 2: Pescado del Día */}
          <div className="group bg-slate-900/40 hover:bg-slate-900/80 backdrop-blur-sm rounded-3xl p-8 border border-white/10 hover:border-cyan-500/30 transition-all duration-300 hover:-translate-y-1.5 shadow-lg">
            <div className="w-14 h-14 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 text-cyan-400 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-inner">
              <Fish className="w-7 h-7" />
            </div>
            <h3 className="font-serif text-2xl font-normal text-white mb-3">
              Pescado del Día
            </h3>
            <p className="text-slate-400 text-sm font-light leading-relaxed">
              Seleccionamos la pesca fresca cada madrugada en el muelle pesquero. Limón recién exprimido, ají limo fresco y leche de tigre que resucita a cualquiera.
            </p>
          </div>

          {/* Pilar 3: Higiene y Buena Yapa */}
          <div className="group bg-slate-900/40 hover:bg-slate-900/80 backdrop-blur-sm rounded-3xl p-8 border border-white/10 hover:border-amber-500/30 transition-all duration-300 hover:-translate-y-1.5 shadow-lg">
            <div className="w-14 h-14 bg-gradient-to-br from-amber-500/20 to-yellow-500/20 text-amber-400 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-inner">
              <Award className="w-7 h-7" />
            </div>
            <h3 className="font-serif text-2xl font-normal text-white mb-3">
              Higiene y Buena Yapa
            </h3>
            <p className="text-slate-400 text-sm font-light leading-relaxed">
              Preparación 100% visible, porciones bien despachadas como le gusta al barrio y protocolos rigurosos de empaque térmico para que tu delivery llegue perfecto.
            </p>
          </div>

        </div>

        {/* 4. Manifiesto de Cocina (Quote Card de Autor) */}
        <div className="relative rounded-3xl p-8 sm:p-12 bg-gradient-to-r from-slate-900/80 via-[#131b26] to-slate-900/80 border border-white/10 overflow-hidden text-center max-w-4xl mx-auto shadow-2xl">
          <div className="absolute -top-12 -left-12 w-48 h-48 bg-[radial-gradient(circle_at_center,rgba(224,122,95,0.18)_0%,transparent_70%)] pointer-events-none" />
          
          <HeartHandshake className="w-8 h-8 text-[#E07A5F] mx-auto mb-5" />

          <blockquote className="font-serif text-xl sm:text-2xl lg:text-3xl text-[#FDFBF7] font-light italic leading-relaxed mb-6">
            «En la carretilla no caben disfraces: el wok ruge al instante y el pescado fresco canta en la leche de tigre. Servimos con orgullo, sazón y corazón para toda nuestra gente.»
          </blockquote>

          <div className="flex flex-col items-center">
            <span className="text-sm font-semibold tracking-wider text-[#E07A5F] uppercase">
              Don Carlos (“El Chino Marino”)
            </span>
            <span className="text-xs text-slate-400 font-light mt-0.5">
              Maestro Salteador & Fundador
            </span>
          </div>
        </div>

        {/* 5. Llamado a la Acción para explorar la carta */}
        {onExploreMenu && (
          <div className="mt-16 text-center">
            <h3 className="font-serif text-2xl sm:text-3xl text-white mb-2">
              ¿Se te antojó probar nuestro sazón?
            </h3>
            <p className="text-slate-400 text-sm mb-6 font-light">
              Revisa los platos disponibles para hoy y calcula tu pedido en tiempo real.
            </p>
            <button
              onClick={onExploreMenu}
              className="inline-flex items-center gap-2.5 bg-gradient-to-r from-[#E07A5F] to-orange-600 hover:from-orange-600 hover:to-red-600 active:scale-95 text-white font-bold text-sm px-8 py-3.5 rounded-2xl shadow-xl shadow-orange-500/25 transition-all cursor-pointer"
            >
              <span>Ver La Carta Completa</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
