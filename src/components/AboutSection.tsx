import { Flame, Fish, Award } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="nosotros" className="py-20 sm:py-28 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16">
        
        {/* Cabecera de la sección estilo editorial */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-3">
            <span className="w-8 h-[1px] bg-[#E07A5F]" />
            <span className="text-xs font-semibold tracking-[0.25em] text-[#E07A5F] uppercase">
              Nuestra Esencia
            </span>
            <span className="w-8 h-[1px] bg-[#E07A5F]" />
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-slate-900 tracking-tight">
            Tradición del Wok & Frescura del Mar
          </h2>
          <p className="mt-4 text-slate-600 text-sm sm:text-base font-light leading-relaxed">
            En <strong>El Chino Marino</strong> unimos las dos mayores debilidades del paladar nacional: la fuerza y el toque ahumado del wok chifero con la frescura inigualable del ceviche recién preparado.
          </p>
        </div>

        {/* Cuadrícula de 3 Pilares de Calidad */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="bg-slate-50/80 rounded-3xl p-8 border border-slate-100 text-center hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300">
            <div className="w-14 h-14 bg-red-100 text-brand-red rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-sm">
              <Flame className="w-7 h-7" />
            </div>
            <h3 className="font-serif text-xl font-bold text-slate-900 mb-2">
              Wok a Fuego Vivo
            </h3>
            <p className="text-slate-600 text-sm font-light leading-relaxed">
              Arroces chaufas y aeropuertos salteados al instante a más de 300°C para lograr ese toque ahumado que ninguna cocina casera puede igualar.
            </p>
          </div>

          <div className="bg-slate-50/80 rounded-3xl p-8 border border-slate-100 text-center hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300">
            <div className="w-14 h-14 bg-cyan-100 text-cyan-800 rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-sm">
              <Fish className="w-7 h-7" />
            </div>
            <h3 className="font-serif text-xl font-bold text-slate-900 mb-2">
              Pescado del Día
            </h3>
            <p className="text-slate-600 text-sm font-light leading-relaxed">
              Seleccionamos la pesca fresca cada madrugada en el terminal pesquero. Limón recién exprimido, ají limo aromático y leche de tigre potente.
            </p>
          </div>

          <div className="bg-slate-50/80 rounded-3xl p-8 border border-slate-100 text-center hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300">
            <div className="w-14 h-14 bg-amber-100 text-amber-700 rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-sm">
              <Award className="w-7 h-7" />
            </div>
            <h3 className="font-serif text-xl font-bold text-slate-900 mb-2">
              Higiene y Buena Yapa
            </h3>
            <p className="text-slate-600 text-sm font-light leading-relaxed">
              Preparación 100% visible, porciones bien despachadas como le gusta al barrio y protocolos rigurosos de empaque térmico para delivery.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
