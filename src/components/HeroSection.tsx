import React from "react";
import { motion } from "framer-motion";
import { scrollToOffer } from "../utils/scrollToOffer";
export function HeroSection() {
  return (
    <section className="relative md:min-h-[100svh] flex flex-col justify-start md:justify-center overflow-hidden bg-transparent pt-4 pb-4 md:py-6">
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none"
      >
        <div className="absolute -top-[10%] left-1/2 -translate-x-1/2 w-[80%] h-[60%] rounded-full bg-[#12324D]/5 blur-3xl" />
      </div>

      <div className="container mx-auto px-3 relative z-10 max-w-4xl md:max-w-6xl lg:max-w-7xl text-center">
        <motion.div
          initial={{
            opacity: 0,
            y: 12,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.5,
          }}
          className="inline-flex items-center gap-2 px-6 py-2.5 mb-3 md:mb-5 rounded-full border border-white/40 bg-[#12324D] text-white font-semibold tracking-[0.18em] uppercase text-[8px]"
        >
          ✨ SISTEMA MAESTRO DE INVESTIGACIÓN DE ACCIDENTES HyS
        </motion.div>

        <motion.h1
          initial={{
            opacity: 0,
            y: 16,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.6,
            delay: 0.1,
          }}
          className="font-heading md:text-5xl lg:text-6xl font-extrabold text-[#142433] mb-7 md:mb-8 text-[40px] leading-snug md:leading-tight px-1"
        >
          Tu investigación te protege...
          <br />
          <span className="text-[#D46A2C]">¿o te expone?</span>
        </motion.h1>

        <motion.div
          initial={{
            opacity: 0,
            scale: 0.96,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: 0.6,
            delay: 0.2,
          }}
          className="mx-auto w-full max-w-[430px] sm:max-w-[498px] md:max-w-[562px] lg:max-w-[626px]"
        >
          <picture>
            <source
              media="(min-width: 768px)"
              srcSet={`${import.meta.env.BASE_URL}sistemamaestro-mockup.png`}
            />
            <img
              src={`${import.meta.env.BASE_URL}sistemamaestro-mockup-mobile.png`}
              alt="Sistema Maestro de Investigación de Accidentes HyS"
              width={672}
              height={672}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="w-full h-auto rounded-2xl"
            />
          </picture>
        </motion.div>

        <motion.p
          initial={{
            opacity: 0,
            y: 16,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.6,
            delay: 0.3,
          }}
          className="md:text-xl text-slate-600 mb-4 md:mb-6 max-w-3xl mx-auto text-[13px] mt-2 md:mt-16 leading-relaxed px-3"
        >
          Metodología Lista, Planillas e informes técnicos listos para
          investigar con rigor, encontrar causas reales y cerrar el ciclo
          preventivo.
        </motion.p>

        <motion.div
          initial={{
            opacity: 0,
            y: 16,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.6,
            delay: 0.4,
          }}
          className="flex flex-col items-center mt-4 md:mt-4"
        >
          <motion.a
            href="#comprar"
            onClick={scrollToOffer}
            whileHover={{
              scale: 1.02,
            }}
            whileTap={{
              scale: 0.98,
            }}
            className="flex items-center justify-center gap-2 sm:gap-3 w-full sm:w-auto bg-[#D46A2C] hover:bg-[#B85A22] text-white font-bold px-5 sm:px-8 py-3.5 sm:py-4 rounded-full shadow-lg shadow-[#D46A2C]/30 transition-colors mb-5 md:mb-14 text-[11.5px] sm:text-[15px] md:text-[16px] whitespace-nowrap"
          >
            🚀 ¡SÍ, QUIERO MI SISTEMA DE INVESTIGACIÓN!
          </motion.a>

          <div className="flex flex-wrap justify-center gap-4 text-sm font-medium text-slate-600">
            <span>
              <span aria-hidden="true">⭐⭐⭐⭐⭐</span> 4.9/5 — Reseñas
              verificadas
            </span>
            <span
              aria-hidden="true"
              className="hidden sm:inline text-slate-300"
            >
              |
            </span>
            <span>
              <span aria-hidden="true">🛡️</span> Garantía de 7 Días — Riesgo
              Cero
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
