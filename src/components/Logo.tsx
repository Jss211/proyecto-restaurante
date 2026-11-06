interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'light' | 'dark'; // 'light' para fondos oscuros (blanco), 'dark' para fondos claros
}

export default function Logo({ size = 'md', variant = 'light' }: LogoProps) {
  // Ajuste de dimensiones según el tamaño solicitado
  const dimensions = {
    sm: 'w-10 h-10',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
  }[size];

  const textColor = variant === 'light' ? 'text-[#FDFBF7]' : 'text-slate-900';

  return (
    <div className="flex items-center gap-3.5 group cursor-pointer">
      {/* ISOTIPO VECTORIAL PERSONALIZADO: Wok + Olas Marinas en Escudo Oro-Naranja */}
      <div
        className={`${dimensions} relative rounded-2xl bg-gradient-to-br from-amber-400 via-orange-500 to-red-600 p-0.5 shadow-lg shadow-orange-500/30 group-hover:shadow-orange-500/50 group-hover:scale-105 transition-all duration-300 flex-shrink-0`}
      >
        <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center relative overflow-hidden">
          
          <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/20 to-amber-300/20" />

          {/* SVG Vectorial: Fusión Wok Chifero + Ola Marina */}
          <svg
            viewBox="0 0 48 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-7 h-7 relative z-10"
          >
            {/* Vapores y llamas superiores */}
            <path
              d="M18 10C18 7.5 20.5 6 20.5 6C20.5 8 19.5 9 20.5 11C21.5 13 18 15 18 10Z"
              fill="url(#fireGrad)"
            />
            <path
              d="M24 8C24 5 27 4 27 4C27 6.5 25.5 8 27 10C28.5 12 24 14 24 8Z"
              fill="url(#fireGrad)"
            />
            <path
              d="M30 10C30 7.5 32.5 6 32.5 6C32.5 8 31.5 9 32.5 11C33.5 13 30 15 30 10Z"
              fill="url(#fireGrad)"
            />

            {/* Cuerpo del Wok */}
            <path
              d="M10 20C10 27.732 16.268 34 24 34C31.732 34 38 20 38 20H10Z"
              fill="url(#wokGrad)"
            />
            <path
              d="M8 19.5C8 18.6716 8.67157 18 9.5 18H38.5C39.3284 18 40 18.6716 40 19.5C40 20.3284 39.3284 21 38.5 21H9.5C8.67157 21 8 20.3284 8 19.5Z"
              fill="#F8FAFC"
            />

            {/* Olas Marinas */}
            <path
              d="M12 37C15 35 18 38 21 37C24 36 27 38 30 37C33 36 36 38 36 38"
              stroke="url(#marineGrad)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M15 41C18 39.5 21 42 24 41C27 40 30 42 33 41"
              stroke="url(#marineGrad)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeOpacity="0.7"
            />

            <defs>
              <linearGradient id="fireGrad" x1="18" y1="4" x2="28" y2="15" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FDE047" />
                <stop offset="1" stopColor="#F97316" />
              </linearGradient>
              <linearGradient id="wokGrad" x1="10" y1="20" x2="38" y2="34" gradientUnits="userSpaceOnUse">
                <stop stopColor="#EA580C" />
                <stop offset="0.6" stopColor="#DC2626" />
                <stop offset="1" stopColor="#991B1B" />
              </linearGradient>
              <linearGradient id="marineGrad" x1="12" y1="35" x2="36" y2="42" gradientUnits="userSpaceOnUse">
                <stop stopColor="#38BDF8" />
                <stop offset="1" stopColor="#0284C7" />
              </linearGradient>
            </defs>
          </svg>

        </div>
      </div>

      {/* Logotipo Tipográfico: Ahora con color adaptable para que resalte nítido en el Footer oscuro */}
      <div>
        <span className={`text-xl sm:text-2xl font-black ${textColor} tracking-tight block leading-none group-hover:text-[#F27059] transition-colors`}>
          El Chino Marino
        </span>
        <span className="text-[11px] font-extrabold text-[#F27059] tracking-widest uppercase mt-1 block">
          Chifa al Wok & Ceviche
        </span>
      </div>
    </div>
  );
}
