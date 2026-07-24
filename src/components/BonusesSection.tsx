import React from "react";
import { motion } from "framer-motion";
const bonuses = [
  {
    num: 1,
    title: "Formulario Maestro de Investigación de Accidentes",
    desc: "Plantilla de 10 páginas que te guía paso a paso, desde los datos generales hasta el plan de acción correctiva.",
    image: "b1.webp",
  },
  {
    num: 2,
    title: "Guion de Entrevistas Profesionales para Testigos y Afectados",
    desc: "30 preguntas técnicas para entrevistar al accidentado y a los testigos sin generar culpa ni silencio.",
    image: "b2.webp",
  },
  {
    num: 3,
    title: "Calculadora de Costos de Accidentes",
    desc: "Excel para calcular y presentar ante la dirección el costo real del accidente y el ahorro de invertir en prevención.",
    image: "b3.webp",
  },
  {
    num: 4,
    title: "Banco de +100 Frases Técnicas para Informes de Investigación",
    desc: "Frases profesionales listas para redactar hechos, causas y recomendaciones sin buscar las palabras correctas.",
    image: "b4.webp",
  },
  {
    num: 5,
    title: "Galería de Árboles de Causas Resueltos",
    desc: "10 casos reales resueltos con Árbol de Causas para replicar esa lógica en tu próxima investigación.",
    image: "b5.webp",
  },
];

export function BonusesSection() {
  return (
    <section className="py-10 md:py-1 bg-transparent">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-8">
          {/* <span className="inline-flex items-center gap-2 px-6 py-2.5 mb-5 rounded-full border border-white/40 bg-[#12324D] text-white font-semibold tracking-[0.18em] uppercase text-xs">
            <Gift className="w-4 h-4 text-[#D46A2C]" />
            5 Bonos Gratis Incluidos
          </span> */}
          <h2 className="font-heading font-bold text-[#142433] text-3xl md:text-5xl leading-tight">
            Y además, recibís{" "}
            <span className="italic text-[#2C5470]">5 bonos gratis</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-5 mb-10">
          {bonuses.map((b, i) => (
            <motion.div
              key={i}
              initial={{
                opacity: 0,
                y: 16,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                delay: i * 0.08,
              }}
              className="bg-white border border-slate-200 rounded-2xl p-3 shadow-sm"
            >
              <div className="relative rounded-xl overflow-hidden mb-3 h-56 bg-[#DCE8EE] flex items-center justify-center">
                <img
                  src={`${import.meta.env.BASE_URL}${b.image}`}
                  alt={`Bono ${b.num}: ${b.title}`}
                  width={400}
                  height={500}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain"
                />
                <span className="absolute top-2.5 left-2.5 bg-rose-500 text-white font-bold text-[11px] tracking-wide uppercase px-2.5 py-1 rounded-md shadow-sm">
                  Bono {b.num}
                </span>
                <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 bg-emerald-600 text-white font-bold text-[11px] tracking-wide uppercase px-2.5 py-1 rounded-md shadow-sm">
                  🎁 Gratis
                </span>
              </div>
              <div className="px-2 pb-2">
                <p className="text-slate-600 text-sm leading-snug">{b.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
