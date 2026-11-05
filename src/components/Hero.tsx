import { ArrowRight } from 'lucide-react';
import { useTypewriter } from '../hooks/useTypewriter';

export default function Hero() {
  // Frases dinámicas que van escribiéndose y rotando al lado del título
  const dynamicText = useTypewriter({
    words: [
      'servido en la mesa.',
      'al fuego vivo del wok.',
      'pesca fresca del día.',
      'con sazón carretillera.',
      'en El Chino Marino.',
    ],
    typingSpeed: 75,
    deletingSpeed: 40,
    pauseDuration: 2000,
  });

  return (
    // SECCIÓN HERO ESTILO ALTA GASTRONOMÍA CONTEMPORÁNEA (Inspirada en MAREA)
    <section
      id="inicio"
      className="relative min-h-[92vh] sm:min-h-screen flex items-center overflow-hidden bg-slate-950 text-white"
    >
      {/* 
        1. FOTO MACRO DE CEVICHE & CHICHARRÓN DE ALTA RESOLUCIÓN:
        Cubre el 100% del fondo con atmósfera gastronómica cinematográfica
      */}
      <img
        src="https://images.unsplash.com/photo-1535400255456-984241443b29?w=1600&auto=format&fit=crop&q=80"
        alt="Ceviche fresco carretillero El Chino Marino"
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover object-center scale-105 pointer-events-none"
      />

      {/* 
        2. CAPAS DE DEGRADADO CINEMATOGRÁFICO:
        Degradado oscuro lateral para hacer emerger la tipografía con contraste impecable
      */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/75 to-black/30 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-black/60 pointer-events-none" />

      {/* 3. CONTENIDO PRINCIPAL ALINEADO A LA IZQUIERDA (Estilo Editorial) */}
      <div className="relative z-10 w-full max-w-[1550px] mx-auto px-6 sm:px-12 lg:px-16 py-24 sm:py-32">
        <div className="max-w-3xl">
          
          {/* Línea de ceja (Eyebrow line) */}
          <div className="flex items-center gap-3.5 mb-6 text-xs sm:text-sm font-semibold tracking-[0.22em] text-slate-300 uppercase">
            <span className="w-10 h-[1.5px] bg-[#E07A5F]" />
            <span>Chifa al Wok & Cocina del Pacífico · Lima</span>
          </div>

          {/* 
            TÍTULO MONUMENTAL CON EFECTO TYPEWRITER (Máquina de escribir):
            'El Pacífico' fijo en serif editorial + frase en cursiva color coral que va escribiéndose
          */}
          <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-[5.5rem] tracking-tight leading-[1.08] text-[#FDFBF7]">
            <span className="block font-normal">El Pacífico</span>
            <span className="block italic text-[#F27059] font-serif font-normal min-h-[1.2em]">
              {dynamicText}
              {/* Cursor parpadeante estilo máquina de escribir */}
              <span className="inline-block w-[3px] h-[0.8em] bg-[#F27059] ml-1.5 align-middle animate-pulse" />
            </span>
          </h1>

          {/* Bajada y Botón de Exploración */}
          <div className="mt-8 sm:mt-12 flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-10">
            <p className="text-slate-300 text-sm sm:text-base md:text-lg max-w-md font-light leading-relaxed">
              Sabores honestos del mar, fuego del wok a más de 300°C y una mirada auténtica a nuestra tradición carretillera.
            </p>

            {/* Botón circular con flecha (idéntico a la referencia) */}
            <a
              href="#menu"
              aria-label="Ir a la carta completa"
              className="group w-14 h-14 sm:w-16 sm:h-16 rounded-full border border-white/40 hover:border-white bg-white/5 hover:bg-white flex items-center justify-center transition-all duration-300 cursor-pointer flex-shrink-0 shadow-lg"
            >
              <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 text-white group-hover:text-slate-950 group-hover:translate-x-1 transition-all duration-300" />
            </a>
          </div>

        </div>
      </div>

      {/* 4. DETALLES EDITORIALES AL BORDE: */}
      
      {/* Coordenadas geográficas en el lateral derecho vertical */}
      <div className="hidden xl:block absolute right-12 top-1/2 -translate-y-1/2 rotate-90 origin-right text-[11px] font-mono tracking-[0.3em] text-slate-400 uppercase select-none pointer-events-none">
        LIMA · PERÚ &nbsp;/&nbsp; 12°03&apos;S 77°02&apos;W
      </div>

      {/* Indicador inferior izquierdo: 'DESCUBRE' */}
      <div className="absolute bottom-8 left-6 sm:left-12 lg:left-16 flex items-center gap-3 text-xs tracking-[0.25em] text-slate-400 uppercase select-none">
        <span className="w-[1.5px] h-6 bg-slate-500 animate-pulse" />
        <span className="text-[11px] font-semibold text-slate-300">Descubre</span>
      </div>
    </section>
  );
}
