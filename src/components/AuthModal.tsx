import { useState } from 'react';
import { X, Mail, Lock, User, ArrowRight, Sparkles } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  initialMode?: 'login' | 'register';
  onClose: () => void;
  onNavigateToAdmin?: () => void;
}

export default function AuthModal({
  isOpen,
  initialMode = 'login',
  onClose,
  onNavigateToAdmin,
}: AuthModalProps) {
  // Pestaña activa: iniciar sesión o registrarse
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  
  // Datos del formulario
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [notification, setNotification] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Por ahora mostramos feedback inmediato en la interfaz
    // Este formulario se conectará directo con Supabase Auth en la fase de Backend
    setNotification(
      mode === 'login'
        ? '¡Listo! Conexión preparada para Supabase Auth.'
        : '¡Cuenta creada! Lista para sincronizar con Supabase.'
    );

    setTimeout(() => {
      setNotification(null);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto p-4 flex items-center justify-center">
      
      {/* 
        Fondo oscuro optimizado:
        Evitamos filtros pesados de backdrop-blur para que no ralentice la pantalla ni gaste recursos de tarjeta gráfica.
      */}
      <div
        className="fixed inset-0 bg-black/70 transition-opacity"
        onClick={onClose}
      />

      {/* Tarjeta del Modal de Autenticación */}
      <div className="relative bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-slate-100 z-10 animate-scale-in">
        
        {/* Cabecera y botón de cerrar */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-orange-100 text-brand-orange rounded-xl">
              <Sparkles className="w-4 h-4" />
            </span>
            <h3 className="font-black text-slate-900 text-lg">
              {mode === 'login' ? 'Bienvenido de vuelta' : 'Crea tu Cuenta'}
            </h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Cerrar modal"
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Pestañas para alternar entre Iniciar Sesión y Registrarse */}
        <div className="grid grid-cols-2 gap-1 bg-slate-100 p-1 rounded-2xl mt-4">
          <button
            type="button"
            onClick={() => { setMode('login'); setNotification(null); }}
            className={`py-2 text-xs font-bold rounded-xl transition cursor-pointer ${
              mode === 'login'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            Iniciar Sesión
          </button>
          <button
            type="button"
            onClick={() => { setMode('register'); setNotification(null); }}
            className={`py-2 text-xs font-bold rounded-xl transition cursor-pointer ${
              mode === 'register'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            Registrarse
          </button>
        </div>

        {/* Mensaje de confirmación temporal */}
        {notification && (
          <div className="mt-3 p-3 bg-emerald-50 text-emerald-700 rounded-xl text-xs font-bold border border-emerald-200 text-center animate-fade-in">
            {notification}
          </div>
        )}

        {/* Formulario */}
        <form onSubmit={handleSubmit} className="mt-4 space-y-3">
          
          {/* Campo Nombre (solo en modo registro) */}
          {mode === 'register' && (
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Tu Nombre
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  required
                  placeholder="Ej. Juan Mendoza"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange"
                />
              </div>
            </div>
          )}

          {/* Campo Correo */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Correo Electrónico
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="email"
                required
                placeholder="tu@correo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange"
              />
            </div>
          </div>

          {/* Campo Contraseña */}
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Contraseña
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-orange/20 focus:border-brand-orange"
              />
            </div>
          </div>

          {/* Botón de Envío */}
          <button
            type="submit"
            className="w-full mt-3 bg-brand-orange hover:bg-orange-600 active:scale-95 text-white py-2.5 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow-md shadow-orange-500/25 transition cursor-pointer"
          >
            <span>{mode === 'login' ? 'Entrar a mi cuenta' : 'Crear mi cuenta'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </form>

        <p className="mt-4 text-center text-[11px] text-slate-400">
          Tus pedidos y platos favoritos quedarán guardados.
        </p>

        {/* Acceso directo al Panel de Administrador para el dueño */}
        {onNavigateToAdmin && (
          <div className="mt-4 pt-4 border-t border-slate-100 text-center">
            <button
              type="button"
              onClick={() => {
                onClose();
                onNavigateToAdmin();
              }}
              className="text-xs text-amber-600 hover:text-amber-700 font-bold inline-flex items-center gap-1.5 transition cursor-pointer"
            >
              <span>🔑 ¿Eres el dueño? Entrar al Panel de Administración</span>
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
