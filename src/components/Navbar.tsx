import { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X, ArrowUpRight, LogOut, User as UserIcon } from 'lucide-react';
import type { User } from '@supabase/supabase-js';
import type { ViewMode } from '../types/restaurant';

interface NavbarProps {
  currentView: ViewMode;
  onNavigate: (view: ViewMode) => void;
  totalItems: number;
  onOpenCart: () => void;
  onOpenAuth: (mode: 'login' | 'register') => void;
  user?: User | null;
  onSignOut?: () => void;
}

export default function Navbar({
  currentView,
  onNavigate,
  totalItems,
  onOpenCart,
  onOpenAuth,
  user,
  onSignOut,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Si estamos en cualquier página que no sea 'inicio', la barra se mantiene con fondo oscuro estilizado
  const isSolidNavbar = isScrolled || currentView !== 'inicio';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lista de secciones / páginas principales
  const navLinks: { name: string; view: ViewMode }[] = [
    { name: 'Inicio', view: 'inicio' },
    { name: 'La carta', view: 'menu' },
    { name: 'Nuestra esencia', view: 'nosotros' },
    { name: 'Ubicación y horarios', view: 'contacto' },
  ];

  const handleLinkClick = (view: ViewMode) => {
    onNavigate(view);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isSolidNavbar
          ? 'bg-slate-950/95 backdrop-blur-md shadow-2xl shadow-black/80'
          : 'bg-gradient-to-b from-black/85 via-black/45 to-transparent'
      }`}
    >
      <div className="w-full max-w-[1550px] mx-auto px-6 sm:px-12 lg:px-16">
        <div className="flex items-center justify-between h-24">
          
          {/* 1. Logotipo: Al hacer clic, vuelve al Inicio */}
          <button
            onClick={() => handleLinkClick('inicio')}
            className="group flex flex-col text-left cursor-pointer"
          >
            <span className="font-serif text-2xl sm:text-3xl font-normal tracking-[0.2em] text-[#FDFBF7] uppercase transition-colors group-hover:text-[#F27059]">
              El Chino Marino
            </span>
            <span className="text-[10px] sm:text-[11px] font-sans font-light tracking-[0.35em] text-slate-300 uppercase -mt-0.5">
              Cocina del Pacífico & Wok
            </span>
          </button>

          {/* 2. Enlaces Centrales con indicador de página activa */}
          <nav className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => {
              const isActive = currentView === link.view;

              return (
                <button
                  key={link.name}
                  onClick={() => handleLinkClick(link.view)}
                  className={`relative text-sm tracking-wider transition-all duration-200 cursor-pointer py-1 ${
                    isActive
                      ? 'text-[#F27059] font-semibold'
                      : 'text-slate-300 font-light hover:text-white'
                  }`}
                >
                  <span>{link.name}</span>

                  {/* Indicador sutil de pestaña activa */}
                  {isActive && (
                    <span className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#F27059] rounded-full animate-fade-in" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* 3. Lado Derecho: Carrito, Sesión y Botón de Pedido */}
          <div className="flex items-center gap-4 sm:gap-6">
            
            {/* Botón Carrito de Compras */}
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

            {/* Iniciar Sesión o Usuario conectado */}
            {user ? (
              <div className="hidden sm:flex items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 text-xs text-slate-200 font-medium max-w-[140px] truncate">
                  <UserIcon className="w-3.5 h-3.5 text-[#F27059] shrink-0" />
                  <span className="truncate">
                    {(user.user_metadata?.full_name as string | undefined) || user.email}
                  </span>
                </span>
                {onSignOut && (
                  <button
                    onClick={onSignOut}
                    title="Cerrar sesión"
                    aria-label="Cerrar sesión"
                    className="p-1.5 text-slate-400 hover:text-white rounded-full hover:bg-white/10 transition cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            ) : (
              <button
                onClick={() => onOpenAuth('login')}
                className="hidden sm:inline-block text-xs uppercase tracking-widest text-slate-300 hover:text-white transition font-medium cursor-pointer"
              >
                Iniciar Sesión
              </button>
            )}

            {/* Botón 'HACER PEDIDO ->' que navega directo a la carta */}
            <button
              onClick={() => handleLinkClick('menu')}
              className="hidden sm:inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#FDFBF7] hover:text-[#F27059] px-4 py-2 border border-white/20 hover:border-[#F27059]/60 rounded-full transition-all cursor-pointer"
            >
              <span>Hacer Pedido</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            {/* Botón menú móvil para celulares */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-slate-200 hover:text-white cursor-pointer"
              aria-label="Abrir menú"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Menú móvil desplegable */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-950/98 shadow-2xl px-6 py-6 space-y-3">
          {navLinks.map((link) => {
            const isActive = currentView === link.view;
            return (
              <button
                key={link.name}
                onClick={() => handleLinkClick(link.view)}
                className={`block w-full text-left py-2 text-base transition ${
                  isActive
                    ? 'text-[#F27059] font-bold pl-2 border-l-2 border-[#F27059]'
                    : 'text-slate-300 font-light hover:text-white'
                }`}
              >
                {link.name}
              </button>
            );
          })}

          <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
            {user ? (
              <>
                <div className="flex items-center justify-center gap-2 text-xs text-slate-200 py-1">
                  <UserIcon className="w-3.5 h-3.5 text-[#F27059]" />
                  <span>{(user.user_metadata?.full_name as string | undefined) || user.email}</span>
                </div>
                {onSignOut && (
                  <button
                    onClick={() => { setMobileMenuOpen(false); onSignOut(); }}
                    className="w-full py-2.5 text-center text-xs uppercase tracking-wider text-slate-300 border border-white/20 rounded-xl cursor-pointer"
                  >
                    Cerrar Sesión
                  </button>
                )}
              </>
            ) : (
              <>
                <button
                  onClick={() => { setMobileMenuOpen(false); onOpenAuth('login'); }}
                  className="w-full py-2.5 text-center text-xs uppercase tracking-wider text-slate-300 border border-white/20 rounded-xl cursor-pointer"
                >
                  Iniciar Sesión
                </button>
                <button
                  onClick={() => { setMobileMenuOpen(false); onOpenAuth('register'); }}
                  className="w-full py-2.5 text-center text-xs uppercase tracking-wider font-bold text-slate-900 bg-[#E07A5F] rounded-xl cursor-pointer"
                >
                  Registrarse
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
