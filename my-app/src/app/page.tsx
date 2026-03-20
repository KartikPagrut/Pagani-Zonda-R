"use client";

import { useRef, useEffect } from "react";
import { useScroll } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "@/components/Navbar";
import ZondaScrollCanvas from "@/components/ZondaScrollCanvas";
import ZondaExperience from "@/components/ZondaExperience";
import ZondaModel from "@/components/ZondaModel";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const SpecsGrid = () => (
  <section className="py-32 px-6 border-t border-white/5 relative bg-gradient-to-b from-pagani-black to-slate-900 overflow-hidden">
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-pagani-gold/50 to-transparent shadow-[0_0_20px_rgba(234,179,8,0.8)]" />
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-pagani-gold/5 via-pagani-black to-pagani-black" />
    
    <div className="max-w-7xl mx-auto relative z-10">
      <div className="flex flex-col items-center justify-center text-center mb-16">
        <h3 className="font-orbitron text-4xl md:text-5xl bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-500 uppercase tracking-[0.2em] mb-4">
          Technical Mastery
        </h3>
        <div className="w-24 h-1 bg-gradient-to-r from-transparent via-pagani-gold to-transparent" />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 font-rajdhani text-lg">
        {[
          { label: "Engine", value: "AMG V12", desc: "6.0L Naturally Aspirated" },
          { label: "Power", value: "750 HP", desc: "@ 7500 RPM" },
          { label: "Weight", value: "1070 KG", desc: "Dry Weight" }
        ].map((spec, idx) => (
          <div key={idx} className="group relative p-1 rounded-2xl bg-gradient-to-b from-white/10 to-transparent hover:from-pagani-gold/40 transition-all duration-500">
            <div className="absolute inset-0 bg-pagani-gold/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
            <div className="relative h-full p-8 rounded-xl bg-pagani-black/80 backdrop-blur-xl border border-white/5 group-hover:border-pagani-gold/30 transition-colors duration-500 flex flex-col items-center text-center">
              <p className="text-pagani-gold mb-4 uppercase tracking-[0.3em] text-sm font-semibold">{spec.label}</p>
              <p className="text-4xl md:text-5xl font-orbitron text-white mb-2 tracking-wider">{spec.value}</p>
              <p className="text-slate-400 tracking-widest text-sm uppercase">{spec.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Features = () => (
  <section className="py-32 px-6 relative bg-pagani-black overflow-hidden">
    <div className="absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-pagani-gold/5 to-transparent pointer-events-none" />
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16 relative z-10">
      <div className="md:w-1/2 space-y-8">
        <div className="inline-block border border-pagani-gold/30 px-4 py-2 rounded-full bg-pagani-gold/5 backdrop-blur-sm">
          <span className="font-rajdhani text-pagani-gold tracking-[0.2em] text-sm uppercase">Engineering perfection</span>
        </div>
        <h3 className="font-orbitron text-5xl md:text-6xl text-white uppercase tracking-widest leading-tight">
          Aero <br/><span className="bg-clip-text text-transparent bg-gradient-to-r from-pagani-gold to-yellow-200">Dynamics</span>
        </h3>
        <p className="font-rajdhani text-slate-300 text-xl tracking-[0.05em] leading-relaxed font-light">
          The Zonda R features an entirely new carbon-titanium central chassis,
          increasing rigidity while reducing weight. Aerodynamics are radically
          altered, offering incredible downforce for track dominance.
        </p>
        <button className="group flex items-center gap-4 text-white font-rajdhani tracking-[0.2em] uppercase text-sm hover:text-pagani-gold transition-colors duration-300">
          <span className="border-b border-pagani-gold/50 pb-1">Discover Architecture</span>
          <div className="w-8 h-[1px] bg-white group-hover:bg-pagani-gold transition-colors duration-300 relative">
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 border-t border-r border-current rotate-45" />
          </div>
        </button>
      </div>
      
      {/* Advanced Aerodynamics Photo Section - Now Featuring 3D Model */}
      <div className="md:w-1/2 w-full aspect-[4/3] rounded-3xl border border-white/5 bg-gradient-to-br from-pagani-black to-slate-900 relative overflow-hidden group shadow-[0_0_50px_rgba(0,0,0,0.8)]">
        
        {/* Render the 3D Model Canvas */}
        <div className="absolute inset-0 z-20">
          <ZondaModel />
        </div>

        {/* Decorative Gradients for depth around the 3D canvas */}
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-pagani-black/80 to-transparent pointer-events-none z-30" />
        <div className="absolute inset-0 border border-pagani-gold/10 rounded-3xl pointer-events-none group-hover:border-pagani-gold/40 transition-colors duration-1000 shadow-[inset_0_0_40px_rgba(234,179,8,0.1)] z-40" />
        
        {/* Tech Corner Accents */}
        <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-white/20 group-hover:border-pagani-gold transition-colors duration-500 z-40" />
        <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-white/20 group-hover:border-pagani-gold transition-colors duration-500 z-40" />
        
        {/* Instruction overlay (fades out on hover) */}
        <div className="absolute top-4 right-4 px-3 py-1 bg-white/5 backdrop-blur border border-white/10 rounded-full text-xs text-white uppercase tracking-widest font-rajdhani z-40 opacity-70 group-hover:opacity-0 transition-opacity">
          Drag to Rotate
        </div>
      </div>
    </div>
  </section>
);

const Bloodline = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo(textRef.current, {
        opacity: 0,
        y: 50,
      }, {
        opacity: 1,
        y: 0,
        duration: 1.5,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        }
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-40 px-6 relative bg-pagani-black overflow-hidden flex flex-col items-center text-center">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-pagani-gold/5 to-transparent pointer-events-none" />
      <div className="max-w-4xl mx-auto relative z-10" ref={textRef}>
        <h3 className="font-orbitron text-4xl md:text-6xl text-white uppercase tracking-widest mb-12 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
          A Bloodline of <span className="text-pagani-gold">Dominance</span>
        </h3>
        <p className="font-rajdhani text-2xl md:text-4xl text-slate-300 font-light leading-relaxed italic mb-8">
          "The Zonda R isn't just a car—it's a declaration. A middle finger to mediocrity, a love letter to speed, and a monument to those who refuse to settle for anything less than perfection."
        </p>
        <div className="w-16 h-[2px] bg-pagani-gold mx-auto mb-4" />
        <p className="font-orbitron text-lg tracking-[0.3em] text-white uppercase">— Pagani Automobili</p>
      </div>
    </section>
  );
};

const MegaFooter = () => {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo(".footer-stagger", {
        opacity: 0,
        y: 30,
      }, {
        opacity: 1,
        y: 0,
        stagger: 0.1,
        duration: 1,
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 80%",
        }
      });
    }, footerRef);
    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} className="pt-32 pb-12 px-6 relative bg-gradient-to-t from-black to-pagani-black border-t border-white/10 overflow-hidden text-white font-rajdhani">
      <div className="absolute inset-0 bg-[url('/images/pagani-Image/ezgif-frame-200.jpg')] bg-cover bg-center opacity-10 mix-blend-screen pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_var(--tw-gradient-stops))] from-pagani-gold/10 via-black/90 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-24">
        {/* Brand Section */}
        <div className="md:col-span-2 footer-stagger">
          <h2 className="font-orbitron text-5xl md:text-7xl font-bold uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-500 mb-6 drop-shadow-xl">
            CLAIM YOUR LEGEND
          </h2>
          <div className="flex items-center gap-4 mb-6">
            <span className="font-orbitron font-bold text-3xl tracking-widest text-white">PAGANI</span>
            <div className="w-12 h-[1px] bg-pagani-gold shadow-[0_0_15px_#EAB308]" />
          </div>
          <p className="text-slate-400 text-lg leading-relaxed font-light mb-8 max-w-md">
            Horacio Pagani's vision: Where art and engineering collide. The Zonda R is the ultimate expression of this philosophy.
          </p>
        </div>

        {/* Links Section */}
        <div className="flex flex-col space-y-4 footer-stagger z-20">
          <h4 className="font-orbitron text-pagani-gold uppercase tracking-[0.2em] mb-4 text-sm font-semibold">Explore</h4>
          {['Models', 'Heritage', 'Technology', 'Art'].map(link => (
            <a key={link} href="#" className="relative group w-fit text-lg hover:text-white text-slate-300 transition-colors">
              {link}
              <div className="absolute -bottom-1 left-0 w-0 h-[1px] bg-pagani-gold group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </div>

        <div className="flex flex-col space-y-4 footer-stagger z-20">
          <h4 className="font-orbitron text-pagani-gold uppercase tracking-[0.2em] mb-4 text-sm font-semibold">Support</h4>
          {['Contact', 'Dealers', 'Service', 'Press'].map(link => (
            <a key={link} href="#" className="relative group w-fit text-lg hover:text-white text-slate-300 transition-colors">
              {link}
              <div className="absolute -bottom-1 left-0 w-0 h-[1px] bg-pagani-gold group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </div>
      </div>

      {/* Subscribe Section */}
      <div className="max-w-7xl mx-auto relative z-20 mt-16 pt-12 border-t border-white/10 footer-stagger flex flex-col md:flex-row items-center justify-between gap-8">
        <div>
          <h4 className="font-orbitron text-2xl uppercase tracking-widest mb-2">Stay Updated</h4>
          <p className="text-slate-400 text-sm tracking-widest uppercase">Join the exclusive Pagani circle</p>
        </div>
        <div className="flex w-full md:w-auto relative group">
          <div className="absolute inset-0 bg-pagani-gold/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-md pointer-events-none" />
          <input 
            type="email" 
            placeholder="Enter your email" 
            className="bg-white/5 border border-white/10 text-white px-6 py-4 outline-none focus:border-pagani-gold/50 transition-colors font-rajdhani uppercase tracking-widest w-full md:w-80 backdrop-blur-md relative z-10"
          />
          <button className="bg-pagani-gold hover:bg-yellow-400 text-black font-bold font-orbitron uppercase tracking-widest px-8 py-4 transition-colors relative z-10">
            Subscribe
          </button>
        </div>
      </div>

      {/* Copyright */}
      <div className="max-w-7xl mx-auto relative z-10 mt-24 text-center pb-8 footer-stagger">
        <p className="text-slate-600 text-sm tracking-[0.2em] uppercase">
          © 2026 Pagani Automobili S.p.A. | Crafted with obsession.
        </p>
      </div>
    </footer>
  );
};

const RacingDNA = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo(cardsRef.current, {
        y: 100,
        opacity: 0,
      }, {
        y: 0,
        opacity: 1,
        stagger: 0.2,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        }
      });
      
      gsap.fromTo('.dna-title', {
        x: -50,
        opacity: 0,
      }, {
        x: 0,
        opacity: 1,
        duration: 1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const dnaItems = [
    {
      icon: "🌪️",
      title: "F1-Derived Airbox",
      desc: "Roof-mounted carbon fiber intake channel feeds the V12 with cool, dense air—maximizing combustion efficiency at 300+ km/h."
    },
    {
      icon: "⚙️",
      title: "Pneumatic Airjacks",
      desc: "Pit-stop-ready onboard jacking system lifts the entire car in seconds for rapid tire changes during track sessions."
    },
    {
      icon: "🔥",
      title: "Inconel Exhaust Headers",
      desc: "Ceramic-coated Inconel 625 headers withstand 1,200°C exhaust temps while shaving precious kilograms."
    },
    {
      icon: "⚡",
      title: "Sequential Gearbox",
      desc: "Xtrac 672 race transmission with multi-disc clutch delivers sub-50ms shifts. No luxury, just speed."
    }
  ];

  return (
    <section ref={sectionRef} className="py-32 px-6 relative bg-pagani-black overflow-hidden border-t border-white/5 text-white">
      {/* Dynamic Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,_var(--tw-gradient-stops))] from-pagani-gold/10 via-pagani-black to-pagani-black opacity-50" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="dna-title mb-16 flex flex-col items-start border-l-4 border-pagani-gold pl-6 opacity-0">
          <h3 className="font-orbitron text-5xl md:text-6xl font-bold uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400 drop-shadow-lg">
            Racing DNA
          </h3>
          <p className="font-rajdhani text-pagani-gold tracking-[0.3em] uppercase mt-2">Track-Only Performance</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {dnaItems.map((item, idx) => (
            <div 
              key={idx} 
              ref={el => { cardsRef.current[idx] = el; }}
              className="relative p-[1px] rounded-2xl bg-gradient-to-b from-white/10 to-transparent group hover:from-pagani-gold/50 transition-all duration-700 opacity-0 transform translate-y-10"
            >
              <div className="absolute inset-0 bg-pagani-gold/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-2xl pointer-events-none" />
              <div className="h-full bg-pagani-black/80 backdrop-blur-xl rounded-2xl p-8 flex flex-col border border-white/5 transition-colors duration-500 overflow-hidden relative">
                
                {/* Hover shine effect */}
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
                
                <div className="text-4xl mb-6 bg-white/5 w-16 h-16 rounded-full flex items-center justify-center border border-white/10 group-hover:border-pagani-gold/50 group-hover:scale-110 transition-all duration-500 shadow-[0_0_15px_rgba(234,179,8,0)] group-hover:shadow-[0_0_20px_rgba(234,179,8,0.2)]">
                  {item.icon}
                </div>
                <h4 className="font-orbitron text-xl text-white uppercase tracking-wider mb-4 group-hover:text-pagani-gold transition-colors duration-300">
                  {item.title}
                </h4>
                <p className="font-rajdhani text-slate-400 text-sm leading-relaxed tracking-wide font-light">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default function Home() {
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <main className="bg-pagani-black text-white relative">
      <Navbar />

      {/* SCROLL SEQUENCE (Locked for 600vh) */}
      <section ref={containerRef} className="h-[600vh] relative">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <ZondaScrollCanvas
            scrollYProgress={scrollYProgress}
            totalFrames={240}
            imageFolderPath="/images/pagani-Image"
          />
          <ZondaExperience scrollYProgress={scrollYProgress} />
        </div>
      </section>

      {/* REST OF SITE (Scrolls naturally after sequence) */}
      <div className="relative z-20 bg-pagani-black">
        <SpecsGrid />
        <Features />
        <RacingDNA />
        <Bloodline />
        <MegaFooter />
      </div>
    </main>
  );
}
