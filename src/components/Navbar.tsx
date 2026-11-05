import { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  totalItems: number;
  onOpenCart: () => void;
  onOpenAuth: (mode: 'login' | 'register') => void;
}

export default function Navbar({
  totalItems,
  onOpenCart,
  onOpenAuth,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Detecta el scroll para oscurecer sutilmente la barra al bajar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Nuestra esencia', href: '#nosotros' },
    { name: 'La carta', href: '#menu' },
    { name: 'Ubicación y horarios', href: '#contacto' },
  ];

  return (
    // NAVBAR EDITORIAL TRASLÚCIDA (Inspirada en el diseño de MAREA)
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-slate-950/90 backdrop-blur-md border-b border-white/10 shadow-lg'
          : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent'
      }`}
    >
      <div className="w-full max-w-[1550px] mx-auto px-6 sm:px-12 lg:px-16">
        <div className="flex items-center justify-between h-24">
          
          {/* 1. Logotipo Editorial Elegante */}
          <a href="#inicio" className="group flex flex-col">
            <span className="font-serif text-2xl sm:text-3xl font-normal tracking-[0.2em] text-[#FDFBF7] uppercase transition-colors group-hover:text-[#F27059]">
              El Chino Marino
            </span>
            <span className="text-[10px] sm:text-[11px] font-sans font-light tracking-[0.35em] text-slate-300 uppercase -mt-0.5">
              Cocina del Pacífico & Wok
            </span>
          </a>

          {/* 2. Enlaces Centrales con Tipografía Minimalista y Gran Espaciado */}
          <nav className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-light tracking-wider text-slate-200 hover:text-[#F27059] transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* 3. Lado Derecho: Carrito, Sesión y Botón de Pedido */}
          <div className="flex items-center gap-4 sm:gap-6">
            
            {/* Botón Carrito */}
            <button
              onClick={onOpenCart}
              aria-label="Ver pedido"
              className="relative p-2.5 text-slate-200 hover:text-white rounded-full hover:bg-white/10 transition cursor-pointer"
            >
              <ShoppingBag className="w-5 h-5 stroke-[1.5]" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#E07A5F] text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-slate-950">
                  {totalItems}
                </span>
              )}
            </button>

            {/* Iniciar Sesión */}
            <button
              onClick={() => onOpenAuth('login')}
              className="hidden sm:inline-block text-xs uppercase tracking-widest text-slate-300 hover:text-white transition font-medium cursor-pointer"
            >
              Iniciar Sesión
            </button>

            {/* Botón Principal de Pedido Estilo MAREA: 'HACER PEDIDO ->' */}
            <a
              href="#menu"
              className="hidden sm:inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#FDFBF7] hover:text-[#F27059] px-4 py-2 border border-white/20 hover:border-[#F27059]/60 rounded-full transition-all cursor-pointer"
            >
              <span>Hacer Pedido</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            {/* Botón menú móvil */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-slate-200 hover:text-white"
              aria-label="Menú"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Menú móvil desplegable */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-950/98 border-b border-white/10 px-6 py-6 space-y-4">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base font-light text-slate-200 hover:text-[#F27059]"
            >
              {link.name}
            </a>
          ))}

          <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenAuth('login'); }}
              className="w-full py-2.5 text-center text-xs uppercase tracking-wider text-slate-300 border border-white/20 rounded-xl"
            >
              Iniciar Sesión
            </button>
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenAuth('register'); }}
              className="w-full py-2.5 text-center text-xs uppercase tracking-wider font-bold text-slate-900 bg-[#E07A5F] rounded-xl"
            >
              Registrarse
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
