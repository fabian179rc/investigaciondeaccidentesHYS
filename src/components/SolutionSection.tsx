import React from "react";
export function SolutionSection() {
  return (
    <section className="py-10 md:py-1 bg-transparent">
      <div className="container mx-auto px-4 max-w-4xl text-center">
        <div className="mb-6">
          <span className="inline-block px-6 py-2.5 mb-5 rounded-full border border-white/40 bg-[#12324D] text-white font-semibold tracking-[0.18em] uppercase text-xs">
            LA SOLUCIÓN — UN SISTEMA TODO EN UNO
          </span>
          <h2 className="font-heading md:text-5xl font-bold text-[#142433] mb-6 max-w-3xl mx-auto text-[24px]">
            El único sistema que te guía desde el minuto cero del accidente
            hasta el cierre con{" "}
            <span className="text-[#2C5470] italic">evidencia defendible</span>
          </h2>
        </div>

        <div className="bg-white/60 border border-[#C6D6DE] text-[#142433] rounded-3xl p-6 md:p-8 shadow-sm">
          <p className="md:text-xl font-medium text-slate-700 text-[16px]">
            Sin improvisar en la escena. Sin informes que nadie lee. Sin causas
            superficiales que no resuelven nada.
          </p>
        </div>
      </div>
    </section>
  );
}
