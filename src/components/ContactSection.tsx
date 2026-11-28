import { MapPin, Clock, Phone, MessageCircle } from 'lucide-react';
import { RESTAURANT_PHONE } from '../utils/whatsapp';

export default function ContactSection() {
  return (
    <section id="contacto" className="py-16 sm:py-20 bg-slate-900 text-white relative overflow-hidden">
      
      {/* Resplandor decorativo optimizado con gradiente radial */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.14)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Lado Izquierdo: Información y Horarios */}
          <div>
            <span className="text-xs font-black tracking-widest text-yellow-400 uppercase">
              Encuéntranos
            </span>
            <h2 className="text-3xl sm:text-4xl font-black mt-2 leading-tight">
              Visítanos en el Puesto o Pide a Domicilio
            </h2>
            <p className="mt-3 text-slate-300 text-sm sm:text-base leading-relaxed">
              Disfruta el sabor al instante recién salido de la sartén y la olla. Atendemos pedidos para llevar, consumo al paso y delivery en toda la zona.
            </p>

            <div className="mt-8 space-y-4">
              
              {/* Horario */}
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <div className="p-2.5 bg-yellow-400/20 text-yellow-300 rounded-xl">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white">Horario de Atención</h4>
                  <p className="text-xs text-slate-300 mt-0.5">
                    Lunes a Domingo: 11:00 AM a 10:00 PM (Ininterrumpido)
                  </p>
                </div>
              </div>

              {/* Ubicación */}
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <div className="p-2.5 bg-brand-red/20 text-red-400 rounded-xl">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white">Ubicación de la Carretilla</h4>
                  <p className="text-xs text-slate-300 mt-0.5">
                    Av. Principal c/ Jr. El Sabor (Frente al Parque Central)
                  </p>
                </div>
              </div>

              {/* Teléfono */}
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <div className="p-2.5 bg-emerald-500/20 text-emerald-400 rounded-xl">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-sm text-white">Central de Pedidos WhatsApp</h4>
                  <p className="text-xs text-slate-300 mt-0.5">
                    +51 987 654 321
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Lado Derecho: Tarjeta Promocional de Delivery Rápido */}
          <div className="bg-gradient-to-br from-brand-red via-brand-orange to-amber-500 rounded-3xl p-8 sm:p-10 text-white shadow-2xl relative overflow-hidden">
            <div className="relative z-10">
              <span className="inline-block bg-black/25 text-yellow-300 text-xs font-black uppercase px-3 py-1 rounded-full mb-4">
                Delivery express
              </span>
              <h3 className="text-2xl sm:text-3xl font-black leading-tight">
                ¿Prefieres no salir de casa?
              </h3>
              <p className="text-red-100 text-sm mt-3 leading-relaxed">
                Arma tu combinación favorita en la carta de arriba, calcula tu presupuesto en soles y te lo enviamos empacado con todo su ají, canchita y salsas.
              </p>

              <div className="mt-8">
                <a
                  href={`https://wa.me/${RESTAURANT_PHONE}?text=${encodeURIComponent('¡Hola El Chino Marino! Quisiera consultar las zonas de cobertura de delivery hoy.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 bg-white text-slate-900 hover:bg-slate-100 active:scale-95 font-black text-sm px-6 py-3.5 rounded-xl shadow-lg transition-all"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-600" />
                  <span>Consultar por WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
