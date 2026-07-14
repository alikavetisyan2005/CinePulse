import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import interstellar from "../../../assets/126edc215f780223a7ce3d889c14bfc6.jpg";
import inception from "../../../assets/inception.jpg";
import hatefull8 from "../../../assets/0aeff2ab7f8eb7a52b9de188f8a860d2.jpg";
import truman from "../../../assets/truman.jpg";
import oppenheimer from "../../../assets/oppenheimer.jpg";

const slides = [interstellar, oppenheimer, inception, hatefull8, truman];

export const AuthSlidePanel: React.FC = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [activeSlide]);

  return (
    <motion.div
      initial={{ x: 50, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ delay: 0.4, duration: 0.6, ease: "easeOut" }}
      className="hidden md:flex md:w-[58%] relative overflow-hidden select-none w-full h-full"
    >
      {/* Crossfading background slides */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${slides[activeSlide]})` }}
        />
      </AnimatePresence>

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-[#800517]/15 to-[#05070C]/50 z-10" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-[#800517]/15 blur-[95px] pointer-events-none z-10" />

      {/* Dot indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setActiveSlide(i)}
            className={`h-[5px] rounded-full transition-all duration-500 ${
              activeSlide === i ? "w-5 bg-white" : "w-[5px] bg-white/30"
            }`}
          />
        ))}
      </div>

      {/* Glass border + text */}
      <div className="absolute inset-5 border border-white/10 rounded-2xl bg-black/10 z-20 flex flex-col justify-end p-8 lg:p-10 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        <div className="max-w-sm">
          <span className="text-[10px] font-bold text-[#800517] uppercase tracking-widest block mb-1">
            Feel the pulse of the cinema
          </span>
          <h3 className="text-lg lg:text-xl font-bold text-white tracking-tight leading-snug">
            The best movie platform
          </h3>
        </div>
      </div>
    </motion.div>
  );
};
