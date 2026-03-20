"use client";

import { motion, MotionValue, useTransform } from "framer-motion";
import { carData } from "@/data/carData";

interface Props {
    scrollYProgress: MotionValue<number>;
}

export default function ZondaExperience({ scrollYProgress }: Props) {
  // Hero Phase (0% - ~25%)
const heroOpacity = useTransform(
  scrollYProgress,
  [0, 0.15, 0.25],
  [1, 1, 0]
);
const heroY = useTransform(scrollYProgress, [0, 0.25], [0, -50]);

// Design Phase (~25% - ~50%)
const designOpacity = useTransform(
  scrollYProgress,
  [0.2, 0.32, 0.4, 0.5],
  [0, 1, 1, 0]
);
const designY = useTransform(scrollYProgress, [0.25, 0.4], [50, 0]);

// Engine Phase (~50% - 100%)
const engineOpacity = useTransform(
  scrollYProgress,
  [0.45, 0.65, 1],
  [0, 1, 1]
);
const engineY = useTransform(scrollYProgress, [0.5, 0.7], [50, 0]);


    return (
        <div className="absolute inset-0 pointer-events-none z-10 w-full h-full max-w-7xl mx-auto px-6">
            {/* Ambient Background Glow (Optional, if you want a general atmospheric feel. Let's keep it clean though) */}
            
            {/* Hero Section */}
            <motion.div
                style={{ opacity: heroOpacity, y: heroY }}
                className="absolute top-1/2 -translate-y-1/2 left-6 lg:left-12 flex flex-col items-start"
            >
                <div className="relative group cursor-default">
                    <div className="absolute -inset-2 bg-pagani-gold/20 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition duration-1000"></div>
                    <h1 className="relative font-orbitron text-6xl md:text-8xl lg:text-9xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-slate-400 mb-2 tracking-[0.1em] drop-shadow-2xl">
                        {carData.hero.title}
                    </h1>
                </div>
                <div className="flex items-center gap-4 mb-10">
                    <div className="h-[2px] w-12 bg-pagani-gold" />
                    <p className="font-rajdhani text-pagani-gold text-2xl md:text-3xl tracking-[0.4em] uppercase font-light drop-shadow-lg">
                        {carData.hero.price}
                    </p>
                </div>
                <button className="pointer-events-auto relative overflow-hidden group font-rajdhani uppercase tracking-[0.3em] font-semibold text-sm px-10 py-4 border border-pagani-gold/30 text-white bg-pagani-black/40 backdrop-blur-md transition-all duration-500 hover:border-pagani-gold hover:shadow-[0_0_40px_rgba(234,179,8,0.3)]">
                    <div className="absolute inset-0 w-0 bg-pagani-gold transition-all duration-[400ms] ease-out group-hover:w-full -z-10" />
                    <span className="relative group-hover:text-pagani-black transition-colors duration-300">
                        {carData.hero.cta}
                    </span>
                </button>
            </motion.div>

            {/* Design Section */}
            <motion.div
                style={{ opacity: designOpacity, y: designY }}
                className="absolute top-1/2 -translate-y-1/2 right-6 lg:right-12 text-right md:w-[40%] bg-pagani-black/30 backdrop-blur-md p-10 rounded-2xl border border-white/5 shadow-2xl"
            >
                <div className="absolute -inset-0.5 bg-gradient-to-br from-pagani-gold/30 to-transparent blur-xl opacity-30 rounded-2xl -z-10"></div>
                <h2 className="font-orbitron text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400 mb-6 tracking-widest uppercase">
                    {carData.design.title}
                </h2>
                <div className="w-24 h-[2px] bg-pagani-gold ml-auto mb-6 shadow-[0_0_15px_rgba(234,179,8,0.5)]" />
                <p className="font-rajdhani text-slate-300 text-lg md:text-2xl font-light tracking-[0.1em] leading-relaxed">
                    {carData.design.description}
                </p>
            </motion.div>

            {/* Engine Section */}
            <motion.div
                style={{ opacity: engineOpacity, y: engineY }}
                className="absolute top-1/2 -translate-y-1/2 right-6 lg:right-12 text-right md:w-[40%] bg-pagani-black/40 backdrop-blur-xl p-10 rounded-2xl border border-pagani-gold/10 shadow-2xl relative overflow-hidden"
            >
                <div className="absolute top-0 right-0 w-32 h-32 bg-pagani-gold/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                <h2 className="font-orbitron text-5xl md:text-7xl font-bold text-white mb-6 tracking-widest uppercase drop-shadow-md">
                    {carData.engine.title}
                </h2>
                <div className="w-24 h-[2px] bg-gradient-to-r from-transparent to-pagani-gold ml-auto mb-6" />
                <div className="bg-black/50 p-6 rounded-lg border border-white/5 inline-block backdrop-blur-md">
                    <p className="font-rajdhani text-pagani-gold text-3xl font-medium tracking-[0.2em] uppercase">
                        {carData.engine.specs}
                    </p>
                </div>
            </motion.div>
        </div>
    );
}
