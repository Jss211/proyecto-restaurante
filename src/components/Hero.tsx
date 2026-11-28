import { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { useTypewriter } from '../hooks/useTypewriter';

interface HeroProps {
  onExploreMenu: () => void;
  onExploreAbout: () => void;
}

const HERO_SLIDES = [
  {
    image: '/images/hero/hero-ceviche.jpg',
    alt: 'Ceviche Carretillero Clásico',
    tag: 'Pesca fresca del día',
  },
  {
    image: '/images/hero/hero-wok.jpg',
    alt: 'Chifa al Wok a Fuego Vivo',
    tag: 'Fuego al Wok a más de 300°C',
  },
  {
    image: '/images/hero/hero-mariscos.jpg',
    alt: 'Dúo Marino y Chicharrón Crocante',
    tag: 'Chicharrón de pota y salsa criolla',
  },
  {
    image: '/images/hero/hero-chifa.jpg',
    alt: 'Arroz Chaufa Especial Ahumado',
    tag: 'Arroz chaufa al paso',
  },
];

// Componente aislado para el Typewriter: evita que todo el árbol de Hero se re-renderice en cada letra
function TypewriterText() {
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
    <span className="block italic text-[#F27059] font-serif font-normal min-h-[1.2em]">
      {dynamicText}
      <span className="inline-block w-[3px] h-[0.8em] bg-[#F27059] ml-1.5 align-middle animate-pulse" />
    </span>
  );
}

export default function Hero({ onExploreMenu, onExploreAbout }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="inicio"
      className="relative min-h-[92vh] sm:min-h-screen flex items-center overflow-hidden bg-slate-950 text-white"
    >
      {/* 1. FONDOS EN TRANSICIÓN DINÁMICA (Optimizado para GPU con will-change-opacity) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === currentSlide;
          return (
            <div
              key={slide.image}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out will-change-[opacity] ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
            >
              <img
                src={slide.image}
                alt={slide.alt}
                loading={index === 0 ? 'eager' : 'lazy'}
                decoding="async"
                className="w-full h-full object-cover object-center"
              />
            </div>
          );
        })}
      </div>

      {/* 
        2. CAPAS DE DEGRADADOS CINEMATOGRÁFICOS DE MÚLTIPLES TONOS:
        Combinamos oscuridad lateral para legibilidad con destellos sutiles de ámbar y vino
        que realzan la calidez de la comida sin saturar la GPU.
      */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/80 to-black/35 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-[#18110e]/25 to-black/70 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(67,20,7,0.25)_0%,transparent_70%)] pointer-events-none" />

      {/* 
        FUNDIDO INFERIOR CINEMATOGRÁFICO PROFUNDO (Sin cortes bruscos):
        Cubre los últimos 250px-380px de la imagen y la desvanece suave y progresivamente
        hacia el color base slate-950 antes del límite inferior del Hero.
      */}
      <div className="absolute bottom-0 inset-x-0 h-64 sm:h-80 lg:h-96 bg-gradient-to-t from-slate-950 via-slate-950/90 via-slate-950/40 to-transparent pointer-events-none z-10" />

      {/* 3. CONTENIDO PRINCIPAL */}
      <div className="relative z-10 w-full max-w-[1550px] mx-auto px-6 sm:px-12 lg:px-16 py-24 sm:py-32">
        <div className="max-w-3xl">
          
          {/* Línea de ceja */}
          <div className="flex items-center gap-3.5 mb-6 text-xs sm:text-sm font-semibold tracking-[0.22em] text-slate-300 uppercase">
            <span className="w-10 h-[1.5px] bg-gradient-to-r from-transparent to-[#E07A5F]" />
            <span>Chifa al Wok & Cocina del Pacífico · Lima</span>
          </div>

          {/* TÍTULO MONUMENTAL CON EFECTO TYPEWRITER AISLADO */}
          <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-[5.5rem] tracking-tight leading-[1.08] text-[#FDFBF7]">
            <span className="block font-normal">El Pacífico</span>
            <TypewriterText />
          </h1>

          {/* Bajada y Botones con navegación directa */}
          <div className="mt-8 sm:mt-12 flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-10">
            <p className="text-slate-300 text-sm sm:text-base md:text-lg max-w-md font-light leading-relaxed">
              Sabores honestos del mar, fuego del wok a más de 300°C y una mirada auténtica a nuestra tradición carretillera.
            </p>

            <div className="flex items-center gap-4">
              <button
                onClick={onExploreMenu}
                aria-label="Ir a la carta completa"
                className="group w-14 h-14 sm:w-16 sm:h-16 rounded-full border border-white/40 hover:border-white bg-white/5 hover:bg-white flex items-center justify-center transition-all duration-300 cursor-pointer flex-shrink-0 shadow-lg shadow-black/40"
              >
                <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 text-white group-hover:text-slate-950 group-hover:translate-x-1 transition-all duration-300" />
              </button>

              <button
                onClick={onExploreAbout}
                className="text-xs uppercase tracking-widest text-slate-300 hover:text-white py-2 px-3 transition cursor-pointer"
              >
                Nuestra Historia
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* 4. DETALLES EDITORIALES AL BORDE */}
      <div className="hidden xl:block absolute right-12 top-1/2 -translate-y-1/2 rotate-90 origin-right text-[11px] font-mono tracking-[0.3em] text-slate-400 uppercase select-none pointer-events-none">
        LIMA · PERÚ &nbsp;/&nbsp; 12°03&apos;S 77°02&apos;W
      </div>

      <div className="absolute bottom-8 left-6 sm:left-12 lg:left-16 flex items-center gap-3 text-xs tracking-[0.25em] text-slate-400 uppercase select-none z-20">
        <span className="w-[1.5px] h-6 bg-slate-500 animate-pulse" />
        <span className="text-[11px] font-semibold text-slate-300">Descubre</span>
      </div>

      {/* 5. INDICADORES DE FOTOS */}
      <div className="absolute bottom-8 right-6 sm:right-12 lg:right-16 flex items-center gap-2.5 z-20">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === currentSlide;
          return (
            <button
              key={slide.image}
              onClick={() => setCurrentSlide(idx)}
              aria-label={`Ver foto: ${slide.alt}`}
              className={`h-1.5 rounded-full transition-all duration-500 cursor-pointer ${
                isActive
                  ? 'w-8 bg-[#F27059]'
                  : 'w-2 bg-white/30 hover:bg-white/60'
              }`}
            />
          );
        })}
      </div>
    </section>
  );
}
