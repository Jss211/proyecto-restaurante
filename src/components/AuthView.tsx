import { useState } from 'react';
import { SmokeLogin } from '@/components/ui/smoke-login';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

interface AuthViewProps {
  initialMode?: 'login' | 'register';
  onBack: () => void;
  onAuthSuccess: () => void;
  onNavigateToAdmin?: () => void;
}

export default function AuthView({
  initialMode = 'login',
  onBack,
  onAuthSuccess,
  onNavigateToAdmin,
}: AuthViewProps) {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [feedback, setFeedback] = useState<{
    type: 'error' | 'success' | 'info';
    message: string;
  } | null>(null);

  const isRegister = mode === 'register';

  const handleSubmit = async ({
    email,
    password,
    name,
  }: {
    email: string;
    password: string;
    name?: string;
  }) => {
    setFeedback(null);

    if (!isSupabaseConfigured || !supabase) {
      setFeedback({
        type: 'info',
        message:
          'Falta configurar VITE_SUPABASE_URL en tu archivo .env.local para activar el inicio de sesión.',
      });
      return;
    }

    if (isRegister) {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: name?.trim() || '',
          },
        },
      });

      if (error) {
        setFeedback({ type: 'error', message: error.message });
        return;
      }

      if (data.session) {
        setFeedback({
          type: 'success',
          message: '¡Cuenta creada! Bienvenido a El Chino Marino.',
        });
        onAuthSuccess();
      } else {
        setFeedback({
          type: 'success',
          message: '¡Cuenta registrada! Revisa tu correo para confirmar tu cuenta.',
        });
      }
      return;
    }

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setFeedback({ type: 'error', message: error.message });
      return;
    }

    setFeedback({
      type: 'success',
      message: '¡Bienvenido de vuelta!',
    });
    onAuthSuccess();
  };

  const handleGoogleSignIn = async () => {
    setFeedback(null);

    if (!isSupabaseConfigured || !supabase) {
      setFeedback({
        type: 'info',
        message:
          'Falta configurar VITE_SUPABASE_URL en .env.local y activar el proveedor Google en Supabase Auth.',
      });
      return;
    }

    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin,
      },
    });

    if (error) {
      setFeedback({ type: 'error', message: error.message });
    }
  };

  const handleForgotPassword = async () => {
    setFeedback(null);

    if (!isSupabaseConfigured || !supabase) {
      setFeedback({
        type: 'info',
        message:
          'Configura VITE_SUPABASE_URL en .env.local para enviar correos de recuperación.',
      });
      return;
    }

    const emailInput = document.getElementById('smoke-email') as HTMLInputElement | null;
    const email = emailInput?.value.trim() ?? '';
    if (!email) {
      setFeedback({
        type: 'info',
        message: 'Escribe tu correo electrónico arriba y vuelve a hacer clic para enviarte el enlace.',
      });
      emailInput?.focus();
      return;
    }

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: window.location.origin,
    });

    if (error) {
      setFeedback({ type: 'error', message: error.message });
      return;
    }

    setFeedback({
      type: 'success',
      message: `Enviamos un enlace de recuperación a ${email}.`,
    });
  };

  const toggleMode = () => {
    setFeedback(null);
    setMode((prev) => (prev === 'login' ? 'register' : 'login'));
  };

  return (
    <SmokeLogin
      brand="El Chino Marino"
      quote="Fuego en el wok, frescura del mar."
      quoteSubtitle="Guarda tus platos favoritos y haz tus pedidos más rápido."
      title={isRegister ? 'Crea tu cuenta' : 'Bienvenido de vuelta'}
      subtitle={
        isRegister
          ? 'Regístrate para guardar tus pedidos y favoritos.'
          : 'Inicia sesión para continuar con tu pedido.'
      }
      showNameField={isRegister}
      nameLabel="Tu nombre"
      namePlaceholder="Ej. Juan Mendoza"
      emailLabel="Correo electrónico"
      emailPlaceholder="tu@correo.com"
      passwordLabel="Contraseña"
      forgotPasswordLabel="¿Olvidaste tu clave?"
      onForgotPassword={handleForgotPassword}
      submitLabel={isRegister ? 'Crear mi cuenta' : 'Iniciar sesión'}
      dividerLabel="O"
      googleLabel="Continuar con Google"
      signUpPrompt={isRegister ? '¿Ya tienes cuenta?' : '¿Nuevo por aquí?'}
      signUpLinkLabel={isRegister ? 'Inicia sesión' : 'Crear una cuenta'}
      onSignUpClick={toggleMode}
      onSubmit={handleSubmit}
      onProviderSignIn={handleGoogleSignIn}
      onBack={onBack}
      backLabel="Volver"
      feedback={feedback}
      defaultTheme="dark"
      footer={
        onNavigateToAdmin ? (
          <button
            type="button"
            onClick={onNavigateToAdmin}
            className="text-[12px] font-medium text-[var(--ink)]/80 underline-offset-4 hover:underline cursor-pointer"
          >
            ¿Eres el dueño? Entrar al Panel de Administración
          </button>
        ) : undefined
      }
    />
  );
}
