export function YapeLogo({ className = 'h-5' }: { className?: string }) {
  return (
    <div className="inline-flex items-center gap-1.5 bg-[#742284] text-white px-2.5 py-1.5 rounded-xl shadow-sm border border-purple-400/30 select-none">
      {/* Isotipo SVG de Yape con su característica gota y cinta estilizada */}
      <svg
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
      >
        <rect width="28" height="28" rx="7" fill="#742284" />
        {/* Punto cian característico de Yape */}
        <circle cx="21" cy="7.5" r="2.5" fill="#00D4B2" />
        {/* 'Y' estilizada en blanco */}
        <path
          d="M7.5 7L12.2 14.5V21H15.8V14.5L20.5 7H16.8L14 11.8L11.2 7H7.5Z"
          fill="white"
        />
      </svg>
      <span className="font-black text-xs tracking-tight text-white">Yape</span>
    </div>
  );
}

export function PlinLogo({ className = 'h-5' }: { className?: string }) {
  return (
    <div className="inline-flex items-center gap-1.5 bg-[#00A8B5] text-white px-2.5 py-1.5 rounded-xl shadow-sm border border-cyan-300/30 select-none">
      {/* Isotipo SVG de Plin con su círculo dinámico */}
      <svg
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
      >
        <rect width="28" height="28" rx="7" fill="#00A8B5" />
        <circle cx="14" cy="14" r="8" stroke="white" strokeWidth="2.5" />
        <circle cx="14" cy="14" r="3.5" fill="#FFB703" />
      </svg>
      <span className="font-black text-xs tracking-tight text-white">Plin</span>
    </div>
  );
}

export function CashLogo({ className = 'h-5' }: { className?: string }) {
  return (
    <div className="inline-flex items-center gap-1.5 bg-emerald-950/80 text-emerald-300 px-2.5 py-1.5 rounded-xl shadow-sm border border-emerald-500/30 select-none">
      {/* Billete SVG de Soles Peruanos */}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
      >
        <rect width="20" height="14" x="2" y="5" rx="2" />
        <line x1="2" x2="22" y1="10" y2="10" />
        <circle cx="12" cy="15" r="2" />
      </svg>
      <span className="font-extrabold text-xs tracking-tight text-emerald-200">
        Efectivo (S/.)
      </span>
    </div>
  );
}
