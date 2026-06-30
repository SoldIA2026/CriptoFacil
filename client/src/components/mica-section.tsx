import { Check, X } from "lucide-react";

export default function MicaSection() {
  return (
    <section className="py-2 bg-black">
      <div className="w-full max-w-[650px] mx-auto px-4">
        <div className="bg-[#0a0a0a] border border-white/10 rounded-lg overflow-hidden">
          {/* Header + Descripción */}
          <div className="bg-gradient-to-r from-blue-600/20 to-blue-800/20 px-4 py-3 border-b border-white/10">
            <h3 className="text-white font-bold text-sm md:text-base flex items-center gap-2">
              <span className="text-blue-400">🛡️</span> ¿Qué es la Ley MICA?
            </h3>
            <p className="text-white/70 text-xs md:text-sm text-left leading-relaxed mt-1">
              La Ley MICA (Markets in Crypto-Assets) es el primer marco regulatorio europeo para regular las criptomonedas y los proveedores de servicios cripto. Con la plena aplicación de MiCA desde finales de 2024, cada vez más usuarios están migrando a exchanges regulados como Bit2Me para operar dentro del marco normativo europeo.
            </p>
          </div>

          {/* Lo que sí aporta MICA */}
          <div className="px-4 py-3 border-b border-white/5">
            <h4 className="text-green-400 font-semibold text-xs uppercase tracking-wide mb-2">
              ✅ Lo que SÍ aporta MICA
            </h4>
            <ul className="space-y-1">
              {[
                "Mayor supervisión de los proveedores de servicios",
                "Requisitos de seguridad y gestión del riesgo",
                "Más transparencia sobre comisiones y riesgos",
                "Procedimientos para reclamaciones y resolución de incidencias",
                "Normas comunes en toda la Unión Europea"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-white/80 text-xs md:text-sm">
                  <Check className="w-3.5 h-3.5 text-green-400 mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Lo que MICA no hace */}
          <div className="px-4 py-3">
            <h4 className="text-red-400 font-semibold text-xs uppercase tracking-wide mb-2">
              ❌ Lo que MICA NO hace
            </h4>
            <ul className="space-y-1">
              {[
                "No garantiza beneficios",
                "No evita pérdidas por la volatilidad del mercado",
                "No asegura que recuperes tu dinero si el precio de un activo cae",
                "No equivale a un fondo de garantía como el de los depósitos bancarios"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-white/80 text-xs md:text-sm">
                  <X className="w-3.5 h-3.5 text-red-400 mt-0.5 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
