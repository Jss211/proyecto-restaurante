import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategoryFilter from './components/CategoryFilter';
import DishList from './components/DishList';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import CartFloatingButton from './components/CartFloatingButton';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import AuthModal from './components/AuthModal';
import { CATEGORIES, DISHES } from './data/mockDishes';
import { useCart } from './hooks/useCart';
import type { CategoryId } from './types/restaurant';

export default function App() {
  // Categoría seleccionada actualmente en el menú
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('todos');

  // Controladores de apertura de modales
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  // Hook centralizado de lógica del carrito, subtotales, delivery y cálculo de presupuesto
  const {
    items,
    totalItems,
    subtotal,
    deliveryFee,
    total,
    deliveryType,
    setDeliveryType,
    addToCart,
    updateQuantity,
    removeFromCart,
    updateItemNotes,
    clearCart,
  } = useCart();

  // Abrir modal de autenticación con el modo específico (login o register)
  const handleOpenAuth = (mode: 'login' | 'register') => {
    setAuthMode(mode);
    setIsAuthOpen(true);
  };

  // Paso al checkout: cerramos el panel lateral y abrimos el formulario para WhatsApp
  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans selection:bg-[#E07A5F] selection:text-white">
      
      {/* 1. Barra de Navegación Editorial Traslúcida */}
      <Navbar
        totalItems={totalItems}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAuth={handleOpenAuth}
      />

      {/* 2. Hero Monumental con Tipografía Garamond y Efecto Typewriter */}
      <Hero />

      {/* 3. Sección de la Carta / Menú Interactivo */}
      <section id="menu" className="py-20 sm:py-28 max-w-7xl w-full mx-auto px-6 sm:px-12 lg:px-16">
        
        {/* Cabecera del Menú estilo editorial */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="w-8 h-[1px] bg-[#E07A5F]" />
            <span className="text-xs font-semibold tracking-[0.25em] text-[#E07A5F] uppercase">
              La Carta
            </span>
            <span className="w-8 h-[1px] bg-[#E07A5F]" />
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-slate-900 tracking-tight">
            Nuestras Especialidades
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base font-light">
            Elige tus platos favoritos, calcula tu presupuesto en tiempo real y pide directo por WhatsApp.
          </p>
        </div>

        {/* Filtro de Categorías */}
        <div className="mb-10">
          <CategoryFilter
            categories={CATEGORIES}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        </div>

        {/* Cuadrícula de Platos */}
        <DishList
          dishes={DISHES}
          selectedCategory={selectedCategory}
          onAddToCart={addToCart}
        />

      </section>

      {/* 4. Sección Sobre Nosotros (Nuestra Esencia) */}
      <AboutSection />

      {/* 5. Sección de Ubicación y Horarios */}
      <ContactSection />

      {/* 6. Pie de Página */}
      <Footer />

      {/* 7. Botón Flotante de Carrito en Móvil */}
      <CartFloatingButton
        totalItems={totalItems}
        total={total}
        onClick={() => setIsCartOpen(true)}
      />

      {/* 8. Panel Lateral (Drawer) de Carrito y Presupuesto */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={items}
        subtotal={subtotal}
        deliveryFee={deliveryFee}
        total={total}
        deliveryType={deliveryType}
        onSetDeliveryType={setDeliveryType}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromCart}
        onUpdateItemNotes={updateItemNotes}
        onProceedToCheckout={handleProceedToCheckout}
      />

      {/* 9. Modal de Confirmación y Envío a WhatsApp */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={items}
        subtotal={subtotal}
        deliveryFee={deliveryFee}
        total={total}
        deliveryType={deliveryType}
        onOrderCompleted={clearCart}
      />

      {/* 10. Modal de Iniciar Sesión / Registrarse */}
      <AuthModal
        isOpen={isAuthOpen}
        initialMode={authMode}
        onClose={() => setIsAuthOpen(false)}
      />

    </div>
  );
}
