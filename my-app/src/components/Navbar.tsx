"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled ? "bg-pagani-black/80 backdrop-blur-xl border-b border-pagani-gold/20 py-4 shadow-[0_4px_30px_rgba(0,0,0,0.5)]" : "bg-gradient-to-b from-black/80 to-transparent py-8"
                }`}
        >
            <div className="max-w-7xl mx-auto flex items-center justify-between px-6">
                <div className="flex items-center gap-4 group cursor-pointer">
                    <span className="font-orbitron font-bold text-3xl tracking-widest text-white group-hover:text-pagani-gold transition-colors duration-500 drop-shadow-lg">
                        PAGANI
                    </span>
                    <span className="font-rajdhani text-pagani-gold tracking-[0.3em] text-sm mt-1 hidden sm:block opacity-80 group-hover:opacity-100 transition-opacity duration-300">
                        ZONDA-R
                    </span>
                </div>
                <button className="relative group overflow-hidden font-rajdhani uppercase tracking-[0.2em] font-semibold text-sm px-8 py-2.5 border border-pagani-gold/50 text-white bg-transparent hover:border-pagani-gold transition-all duration-500">
                    <div className="absolute inset-0 w-0 bg-pagani-gold group-hover:w-full transition-all duration-500 ease-out -z-10" />
                    <span className="relative z-10 group-hover:text-pagani-black transition-colors duration-300">
                        Inquire
                    </span>
                </button>
            </div>
        </motion.nav>
    );
}
