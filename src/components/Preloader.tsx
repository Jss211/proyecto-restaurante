import { useState, useEffect } from 'react';
import { Flame } from 'lucide-react';

export default function Preloader() {
  const [loading, setLoading] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    // Si ya vio la bienvenida en esta sesión, mostramos un destello ultra veloz (250ms)
    // En la primera visita, dura 550ms para que se sienta dinámico e instantáneo.
    let hasSeen = false;
    try {
      hasSeen = !!sessionStorage.getItem('chino_preloader_seen');
    } catch (_) {}

    const displayTime = hasSeen ? 250 : 550;
    const fadeDuration = 350;

    const fadeTimer = setTimeout(() => {
      setFading(true);
      try {
        sessionStorage.setItem('chino_preloader_seen', 'true');
      } catch (_) {}
    }, displayTime);

    const removeTimer = setTimeout(() => {
      setLoading(false);
    }, displayTime + fadeDuration);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  const handleDismiss = () => {
    setFading(true);
    setTimeout(() => setLoading(false), 200);
  };

  if (!loading) return null;

  return (
    // PANTALLA DE CARGA ULTRA LIGERA (Destello Cinematográfico Veloz)
    // Clicable para descartar de inmediato si el comensal tiene prisa
    <div
      onClick={handleDismiss}
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#07090E] text-white transition-opacity duration-350 cursor-pointer select-none ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      aria-hidden={fading}
    >
      {/* Resplandor ámbar optimizado con gradiente radial (0 coste de renderizado) */}
      <div className="absolute w-80 h-80 bg-[radial-gradient(circle_at_center,rgba(224,122,95,0.18)_0%,transparent_70%)] pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center text-center px-4">
        
        {/* Ícono de Wok a Fuego Vivo animado */}
        <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-amber-500/20 via-[#E07A5F]/30 to-orange-600/20 border border-[#E07A5F]/40 flex items-center justify-center mb-4 shadow-lg shadow-orange-500/10">
          <Flame className="w-6 h-6 text-[#E07A5F] animate-pulse" />
        </div>

        {/* Logotipo Tipográfico Monumental */}
        <span className="font-serif text-3xl sm:text-5xl tracking-[0.25em] text-[#FDFBF7] uppercase">
          El Chino Marino
        </span>
        
        <span className="text-[10px] sm:text-xs font-sans font-light tracking-[0.4em] text-[#E07A5F] uppercase mt-2">
          Cocina del Pacífico & Wok
        </span>

        {/* Barra de progreso lineal minimalista */}
        <div className="w-40 sm:w-52 h-[2px] bg-white/10 rounded-full mt-6 overflow-hidden relative">
          <div className="h-full bg-gradient-to-r from-amber-400 via-[#E07A5F] to-orange-600 rounded-full animate-loader-progress" />
        </div>

        <span className="text-[10px] font-mono tracking-widest text-slate-400 uppercase mt-3">
          Encendiendo el Wok...
        </span>

      </div>
    </div>
  );
}
