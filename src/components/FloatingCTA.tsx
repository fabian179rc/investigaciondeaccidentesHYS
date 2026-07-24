import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { scrollToOffer } from "../utils/scrollToOffer";

export function FloatingCTA() {
  const [pastThreshold, setPastThreshold] = useState(false);
  const [offerInView, setOfferInView] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastThreshold(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const offerEl = document.getElementById("comprar");
    if (!offerEl) return;
    const observer = new IntersectionObserver(
      ([entry]) => setOfferInView(entry.isIntersecting),
      { threshold: 0.15 },
    );
    observer.observe(offerEl);
    return () => observer.disconnect();
  }, []);

  const visible = pastThreshold && !offerInView;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-6 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none"
        >
          <div className="pointer-events-auto">
            <a
              href="#comprar"
              onClick={scrollToOffer}
              className="inline-flex items-center justify-center gap-2 bg-[#D46A2C] hover:bg-[#B85A22] text-white font-bold text-[11.5px] sm:text-base px-5 sm:px-8 py-3 sm:py-4 rounded-full shadow-2xl shadow-[#D46A2C]/40 border-2 border-white/20 transition-colors whitespace-nowrap"
            >
              🚀 SÍ, QUIERO MI SISTEMA DE INVESTIGACIÓN
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
