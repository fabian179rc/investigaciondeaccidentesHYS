import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { getCheckoutUrl } from "../utils/checkoutUrl";
export function FinalPricingCTA() {
  return (
    <section className="py-10 md:py-14 bg-transparent text-[#142433] text-center relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none"
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] rounded-full bg-[#12324D]/10 blur-[100px]" />
      </div>
      <div className="container mx-auto px-4 max-w-3xl relative z-10">
        <div className="mb-5">
          <span className="inline-block px-6 py-2.5 rounded-full border border-white/40 bg-[#12324D] text-white font-semibold tracking-[0.18em] uppercase text-xs">
            ⚡ Última Oportunidad
          </span>
        </div>
        <h2 className="text-3xl md:text-5xl font-bold font-heading text-[#142433] mb-5 leading-tight">
          Cada accidente sin investigar bien es un accidente que se va a
          repetir.
        </h2>
        <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
          Un método claro, riguroso y documentado para investigar con autoridad
          técnica — listo para usar desde hoy.
        </p>

        <div className="bg-white border border-[#C6D6DE] rounded-3xl p-6 md:p-7 shadow-lg shadow-black/5 max-w-xl mx-auto mb-6">
          <h3 className="font-bold text-[#12324D] mb-2 text-base md:text-lg">
            Kit Completo: Sistema Maestro de Investigación de Accidentes HyS
            <br />+ 5 Bonos GRATIS
          </h3>
          <div className="text-slate-500 line-through mb-2">$74.940 ARS</div>
          <div className="text-4xl font-bold text-[#D46A2C] mb-6">
            $19.990 ARS
          </div>
          <motion.a
            href={getCheckoutUrl()}
            whileHover={{
              scale: 1.02,
            }}
            whileTap={{
              scale: 0.98,
            }}
            className="flex items-center justify-center gap-2 sm:gap-3 w-full bg-[#D46A2C] hover:bg-[#B85A22] text-white font-bold text-[11.5px] sm:text-base md:text-lg px-4 sm:px-6 py-4 sm:py-5 rounded-full shadow-lg shadow-[#D46A2C]/30 transition-colors mb-4 whitespace-nowrap md:whitespace-normal"
          >
            <span className="text-center">
              🚀 SÍ, QUIERO MI SISTEMA DE INVESTIGACIÓN
            </span>
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 flex-shrink-0" />
          </motion.a>
        </div>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-2 sm:gap-4 text-sm text-slate-500 font-medium">
          <span>
            <span aria-hidden="true">⭐⭐⭐⭐⭐</span> 4.9/5 — Reseñas
            verificadas
          </span>
          <span aria-hidden="true" className="hidden sm:inline text-slate-300">
            |
          </span>
          <span>
            <span aria-hidden="true">🛡️</span> Garantía de 7 Días — Riesgo Cero
          </span>
        </div>
      </div>
    </section>
  );
}
