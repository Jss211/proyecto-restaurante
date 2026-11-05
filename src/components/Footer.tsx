import { Heart } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-900">
      <div className="w-full max-w-[1550px] mx-auto px-6 sm:px-10 lg:px-14">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-900">
          
          {/* Logo oficial */}
          <div className="flex items-center gap-3">
            <Logo size="sm" />
          </div>

          {/* Enlaces Rápidos */}
          <div className="flex flex-wrap justify-center gap-8 text-sm font-semibold text-slate-400">
            <a href="#inicio" className="hover:text-white transition">Inicio</a>
            <a href="#menu" className="hover:text-white transition">Nuestra Carta</a>
            <a href="#nosotros" className="hover:text-white transition">Nosotros</a>
            <a href="#contacto" className="hover:text-white transition">Ubicación y Horarios</a>
          </div>

          {/* Métodos de Pago Aceptados */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500 font-medium">Aceptamos:</span>
            <span className="bg-purple-900/40 text-purple-300 border border-purple-700/40 text-[11px] font-bold px-3 py-1 rounded-lg">
              Yape
            </span>
            <span className="bg-cyan-900/40 text-cyan-300 border border-cyan-700/40 text-[11px] font-bold px-3 py-1 rounded-lg">
              Plin
            </span>
            <span className="bg-emerald-900/40 text-emerald-300 border border-emerald-700/40 text-[11px] font-bold px-3 py-1 rounded-lg">
              Efectivo
            </span>
          </div>

        </div>

        {/* Créditos y Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-3">
          <p>
            © {currentYear} El Chino Marino. Todos los derechos reservados.
          </p>
          <p className="flex items-center gap-1.5">
            <span>Sabor tradicional preparado con</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 inline" />
            <span>para el barrio.</span>
          </p>
        </div>

      </div>
    </footer>
  );
}
