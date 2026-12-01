import { useEffect, useState } from 'react';
import type { User } from '@supabase/supabase-js';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategoryFilter from './components/CategoryFilter';
import DishList from './components/DishList';
import DishCard from './components/DishCard';
import StoreOfferings from './components/StoreOfferings';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import CartFloatingButton from './components/CartFloatingButton';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import AuthView from './components/AuthView';
import Preloader from './components/Preloader';
import AdminDashboard from './components/AdminDashboard';
import { CATEGORIES, DISHES } from './data/mockDishes';
import { useCart } from './hooks/useCart';
import { supabase } from './lib/supabase';
import type { CategoryId, ViewMode, Dish } from './types/restaurant';
import { ArrowRight, MapPin, Clock, Phone, UtensilsCrossed } from 'lucide-react';
import { RESTAURANT_PHONE } from './utils/whatsapp';

export default function App() {
  // Estado para controlar la página / sección activa seleccionada desde el Navbar
  const [currentView, setCurrentView] = useState<ViewMode>('inicio');
  const [previousView, setPreviousView] = useState<ViewMode>('inicio');
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    if (!supabase) return;

    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  // Estado dinámico de platos con persistencia local (listo para conectar con Supabase / base de datos)
  const [dishes, setDishes] = useState<Dish[]>(() => {
    try {
      const saved = localStorage.getItem('chino_dishes');
      if (saved) return JSON.parse(saved);
    } catch (_) {}
    return DISHES;
  });

  const handleUpdateDish = (updatedDish: Dish) => {
    setDishes((prev) => {
      const next = prev.map((d) => (d.id === updatedDish.id ? updatedDish : d));
      try {
        localStorage.setItem('chino_dishes', JSON.stringify(next));
      } catch (_) {}
      return next;
    });
  };

  const handleAddDish = (newDish: Dish) => {
    setDishes((prev) => {
      const next = [newDish, ...prev];
      try {
        localStorage.setItem('chino_dishes', JSON.stringify(next));
      } catch (_) {}
      return next;
    });
  };

  const handleDeleteDish = (dishId: string) => {
    setDishes((prev) => {
      const next = prev.filter((d) => d.id !== dishId);
      try {
        localStorage.setItem('chino_dishes', JSON.stringify(next));
      } catch (_) {}
      return next;
    });
  };

  const handleResetDishes = () => {
    setDishes(DISHES);
    try {
      localStorage.removeItem('chino_dishes');
    } catch (_) {}
  };

  // Categoría seleccionada dentro de la carta
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('todos');

  // Modales
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  // Carrito de compras y presupuesto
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

  // Función para navegar entre secciones limpiamente sin recargas
  const handleNavigate = (view: ViewMode) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleOpenAuth = (mode: 'login' | 'register') => {
    setAuthMode(mode);
    if (currentView !== 'auth') {
      setPreviousView(currentView);
    }
    handleNavigate('auth');
  };

  const handleSignOut = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
  };

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  // Seleccionamos 4 platos emblemáticos destacados para la portada de inicio
  const featuredDishes = dishes.filter((dish) => dish.popular).slice(0, 4);

  if (currentView === 'auth') {
    return (
      <AuthView
        initialMode={authMode}
        onBack={() => handleNavigate(previousView === 'auth' ? 'inicio' : previousView)}
        onAuthSuccess={() => handleNavigate(previousView === 'auth' ? 'inicio' : previousView)}
        onNavigateToAdmin={() => handleNavigate('admin')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-[#E07A5F] selection:text-white">
      
      {/* 0. Pantalla de Bienvenida y Carga Inicial (Preloader Editorial) */}
      <Preloader />

      {/* 1. Barra de Navegación con cambio de sección al hacer clic */}
      <Navbar
        currentView={currentView}
        onNavigate={handleNavigate}
        totalItems={totalItems}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAuth={handleOpenAuth}
        user={user}
        onSignOut={handleSignOut}
      />

      {/* 2. CONTENIDO PRINCIPAL MODULAR */}
      <main className="flex-1">
        
        {/* ======================================================== */}
        {/* VISTA 1: INICIO (Portada rica con degradados continuos)   */}
        {/* ======================================================== */}
        {currentView === 'inicio' && (
          <div className="animate-fade-in">
            {/* Banner Monumental con Typewriter y fotos dinámicas */}
            <Hero
              onExploreMenu={() => handleNavigate('menu')}
              onExploreAbout={() => handleNavigate('nosotros')}
            />

            {/* 
              SECCIÓN A: Platos Estrella del Barrio
              Degradado continuo con toques ahumados y cálidos sin cortes ni líneas
            */}
            <section className="relative bg-gradient-to-b from-slate-950 via-[#141820] via-[#1a1412] to-[#12161c] py-20 sm:py-28 px-6 sm:px-12 lg:px-16 -mt-1 overflow-hidden">
              
              {/* Resplandor ambiental de fondo optimizado con gradiente radial */}
              <div className="absolute top-10 right-10 w-96 h-96 bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.12)_0%,transparent_70%)] pointer-events-none" />

              <div className="max-w-6xl mx-auto relative z-10">
                <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 mb-12">
                  <div>
                    <span className="text-xs font-semibold tracking-[0.25em] text-[#E07A5F] uppercase block mb-1.5">
                      Los Favoritos de la Carretilla
                    </span>
                    <h2 className="font-serif text-3xl sm:text-5xl text-[#FDFBF7] tracking-tight">
                      Especialidades Destacadas
                    </h2>
                  </div>

                  <button
                    onClick={() => handleNavigate('menu')}
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#E07A5F] hover:text-white transition cursor-pointer"
                  >
                    <span>Ver Carta Completa ({dishes.length} especialidades)</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                {/* 4 Platos Estrella en cuadrícula responsive */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {featuredDishes.map((dish) => (
                    <DishCard
                      key={dish.id}
                      dish={dish}
                      onAddToCart={addToCart}
                    />
                  ))}
                </div>

                {/* Botón central para pasar a ver toda la carta */}
                <div className="mt-12 text-center">
                  <button
                    onClick={() => handleNavigate('menu')}
                    className="inline-flex items-center gap-2.5 bg-gradient-to-r from-[#E07A5F] to-orange-600 hover:from-orange-600 hover:to-red-600 active:scale-95 text-white font-bold text-sm px-9 py-4 rounded-2xl shadow-xl shadow-orange-500/25 transition-all cursor-pointer"
                  >
                    <UtensilsCrossed className="w-4 h-4" />
                    <span>Explorar Todos los Platos y Bebidas</span>
                  </button>
                </div>
              </div>
            </section>

            {/* SECCIÓN B: Información de la Tienda y Lo Que Ofrece (con Iconos SVG y Degradado continuo) */}
            <StoreOfferings
              onExploreMenu={() => handleNavigate('menu')}
              onExploreAbout={() => handleNavigate('nosotros')}
            />

            {/* SECCIÓN C: Franja de Visita Rápida y Horarios en Degradado Nocturno */}
            <section className="bg-gradient-to-b from-slate-950 via-[#0d1117] to-slate-950 py-20 px-6 sm:px-12 lg:px-16">
              <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Horario */}
                <div className="p-6 rounded-3xl bg-slate-900/40 border border-white/10 hover:border-white/20 transition flex items-center gap-4">
                  <div className="p-3 bg-yellow-500/10 text-yellow-400 rounded-2xl">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Horario de Atención</h4>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Lunes a Domingo: 11:00 AM a 10:00 PM
                    </p>
                  </div>
                </div>

                {/* Ubicación */}
                <div className="p-6 rounded-3xl bg-slate-900/40 border border-white/10 hover:border-white/20 transition flex items-center gap-4">
                  <div className="p-3 bg-red-500/10 text-red-400 rounded-2xl">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Dónde Encontrarnos</h4>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Av. Principal c/ Jr. El Sabor (Frente al Parque)
                    </p>
                  </div>
                </div>

                {/* Pedidos Directos */}
                <div className="p-6 rounded-3xl bg-slate-900/40 border border-white/10 hover:border-white/20 transition flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-2xl">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white">Central de Pedidos</h4>
                      <p className="text-xs text-slate-400 mt-0.5">+51 987 654 321</p>
                    </div>
                  </div>

                  <a
                    href={`https://wa.me/${RESTAURANT_PHONE}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl transition shadow-lg shadow-emerald-600/30"
                    title="Chatear por WhatsApp"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>

              </div>
            </section>
          </div>
        )}

        {/* ======================================================== */}
        {/* VISTA 2: LA CARTA (Página dedicada exclusivamente al menú) */}
        {/* ======================================================== */}
        {currentView === 'menu' && (
          <div className="pt-28 pb-20 px-6 sm:px-12 lg:px-16 max-w-7xl mx-auto animate-fade-in">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <div className="flex items-center justify-center gap-3 mb-3">
                <span className="w-8 h-[1px] bg-[#E07A5F]" />
                <span className="text-xs font-semibold tracking-[0.25em] text-[#E07A5F] uppercase">
                  La Carta Carretillera
                </span>
                <span className="w-8 h-[1px] bg-[#E07A5F]" />
              </div>
              <h1 className="font-serif text-4xl sm:text-6xl text-[#FDFBF7] tracking-tight">
                Nuestras Especialidades
              </h1>
              <p className="mt-3 text-slate-400 text-sm sm:text-base font-light">
                Chifas humeantes, ceviches marinos frescos y combinados listos para disfrutar o pedir por delivery.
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

            {/* Cuadrícula completa de platos */}
            <DishList
              dishes={dishes}
              selectedCategory={selectedCategory}
              onAddToCart={addToCart}
            />
          </div>
        )}

        {/* ======================================================== */}
        {/* VISTA 3: SOBRE LA TIENDA (Página de historia y esencia)   */}
        {/* ======================================================== */}
        {currentView === 'nosotros' && (
          <div className="pt-24 animate-fade-in">
            <AboutSection onExploreMenu={() => handleNavigate('menu')} />
          </div>
        )}

        {/* ======================================================== */}
        {/* VISTA 4: UBICACIÓN Y HORARIOS (Página de contacto/visita) */}
        {/* ======================================================== */}
        {currentView === 'contacto' && (
          <div className="pt-24 animate-fade-in">
            <ContactSection />
          </div>
        )}

        {/* ======================================================== */}
        {/* VISTA 5: PANEL DE ADMINISTRADOR (Gestión de carta/dueño)  */}
        {/* ======================================================== */}
        {currentView === 'admin' && (
          <AdminDashboard
            dishes={dishes}
            onUpdateDish={handleUpdateDish}
            onAddDish={handleAddDish}
            onDeleteDish={handleDeleteDish}
            onResetDishes={handleResetDishes}
            onExitAdmin={() => handleNavigate('inicio')}
          />
        )}

      </main>

      {/* 3. Pie de página en todas las vistas con degradado continuo */}
      <Footer onNavigate={handleNavigate} />

      {/* 4. Botón Flotante de Carrito en Móvil */}
      <CartFloatingButton
        totalItems={totalItems}
        total={total}
        onClick={() => setIsCartOpen(true)}
      />

      {/* 5. Panel Lateral (Drawer) de Carrito y Presupuesto */}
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

      {/* 6. Modal de Confirmación y Envío a WhatsApp */}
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

    </div>
  );
}
