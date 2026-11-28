import { Heart } from 'lucide-react';
import { YapeLogo, PlinLogo, CashLogo } from './PaymentBadges';
import type { ViewMode } from '../types/restaurant';

interface FooterProps {
  onNavigate?: (view: ViewMode) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (view: ViewMode) => {
    if (onNavigate) {
      onNavigate(view);
    }
  };

  return (
    // FOOTER EN DEGRADADO FLUIDO (Sin líneas duras que corten la experiencia)
    <footer className="bg-gradient-to-b from-slate-950 via-[#0a0d12] to-black text-slate-300 py-16">
      <div className="w-full max-w-[1550px] mx-auto px-6 sm:px-12 lg:px-16">
        
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 pb-10 border-b border-white/5">
          
          {/* 1. Logotipo Editorial Elegante */}
          <button
            onClick={() => handleLinkClick('inicio')}
            className="group flex flex-col text-left cursor-pointer"
          >
            <span className="font-serif text-2xl sm:text-3xl font-normal tracking-[0.2em] text-[#FDFBF7] uppercase transition-colors group-hover:text-[#F27059]">
              El Chino Marino
            </span>
            <span className="text-[10px] sm:text-[11px] font-sans font-light tracking-[0.35em] text-[#E07A5F] uppercase mt-0.5">
              Cocina del Pacífico & Wok
            </span>
          </button>

          {/* 2. Enlaces Rápidos de Navegación */}
          <div className="flex flex-wrap justify-center gap-6 sm:gap-8 text-sm font-semibold text-slate-300">
            <button
              onClick={() => handleLinkClick('inicio')}
              className="hover:text-[#F27059] transition cursor-pointer"
            >
              Inicio
            </button>
            <button
              onClick={() => handleLinkClick('menu')}
              className="hover:text-[#F27059] transition cursor-pointer"
            >
              La Carta
            </button>
            <button
              onClick={() => handleLinkClick('nosotros')}
              className="hover:text-[#F27059] transition cursor-pointer"
            >
              Nuestra Esencia
            </button>
            <button
              onClick={() => handleLinkClick('contacto')}
              className="hover:text-[#F27059] transition cursor-pointer"
            >
              Ubicación y Horarios
            </button>
          </div>

          {/* 3. Logos Vectoriales Oficiales de Pago */}
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="text-xs text-slate-400 font-medium mr-1">Aceptamos:</span>
            <YapeLogo className="w-5 h-5" />
            <PlinLogo className="w-5 h-5" />
            <CashLogo className="w-4 h-4" />
          </div>

        </div>

        {/* 4. Créditos, Acceso de Administrador y Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-3">
          <p>
            © {currentYear} El Chino Marino. Todos los derechos reservados.
          </p>

          <div className="flex items-center gap-4">
            <button
              onClick={() => handleLinkClick('admin')}
              className="inline-flex items-center gap-1.5 text-slate-400 hover:text-amber-400 transition cursor-pointer"
              title="Panel exclusivo para el dueño del restaurante"
            >
              <span>🔑 Acceso Administrador (Dueño)</span>
            </button>

            <span className="text-slate-700 hidden sm:inline">|</span>

            <p className="flex items-center gap-1.5">
              <span>Sabor tradicional preparado con</span>
              <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 inline" />
              <span>para el barrio.</span>
            </p>
          </div>
        </div>

      </div>
    </footer>
  );
}
