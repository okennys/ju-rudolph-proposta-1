import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import FilmStrip from "../components/FilmStrip";
import Footer from "../components/Footer";
import { motion } from "framer-motion";

export default function Home() {
  const [index, setIndex] = useState(0);
  const isScrolling = useRef(false);

  useEffect(() => {
    // Hide scrolling on the document level when on Home
    document.body.style.overflow = "hidden";
    
    // Index 0 (Banner), Index 1 (Filmstrip - grayscale images), Index 3 (Filmstrip - grayscale images), Index 4 (Footer fashion image background with black/40 overlay)
    const isDark = index === 0 || index === 1 || index === 3 || index === 4;
    window.dispatchEvent(new CustomEvent('headerTheme', { detail: isDark ? 'dark' : 'light' }));

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (isScrolling.current) return;

      if (e.deltaY > 50) {
        if (index < 4) {
          isScrolling.current = true;
          setIndex(prev => prev + 1);
          setTimeout(() => { isScrolling.current = false; }, 1000);
        }
      } else if (e.deltaY < -50) {
        if (index > 0) {
          isScrolling.current = true;
          setIndex(prev => prev - 1);
          setTimeout(() => { isScrolling.current = false; }, 1000);
        }
      }
    };

    let touchStartY = 0;
    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };
    
    const handleTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      if (isScrolling.current) return;
      
      const touchEndY = e.touches[0].clientY;
      const delta = touchStartY - touchEndY;
      
      if (delta > 40) {
        if (index < 4) {
          isScrolling.current = true;
          setIndex(prev => prev + 1);
          setTimeout(() => { isScrolling.current = false; }, 1000);
        }
      } else if (delta < -40) {
        if (index > 0) {
          isScrolling.current = true;
          setIndex(prev => prev - 1);
          setTimeout(() => { isScrolling.current = false; }, 1000);
        }
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("touchstart", handleTouchStart, { passive: false });
    window.addEventListener("touchmove", handleTouchMove, { passive: false });

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
      document.body.style.overflow = "auto";
    };
  }, [index]);

  const sections = [
    // 0: BANNER PRINCIPAL
    <div key="sec0" className="relative w-full h-full flex flex-col justify-end items-center pb-12 bg-neutral-200">
      <div className="absolute inset-0 z-0 bg-neutral-200">
        <img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=2000" alt="Spring Summer" className="w-full h-full object-cover object-top contrast-110 grayscale" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
      </div>
      <div className="relative text-center text-white z-10 flex flex-col items-center">
        <h2 className="text-[11px] tracking-[0.2em] font-bold uppercase mb-1">Spring Summer 26</h2>
        <Link to="/category/editorial" className="text-[10px] tracking-widest uppercase hover:opacity-70 transition-opacity">Explorar</Link>
        <div className="mt-4 animate-bounce opacity-80 cursor-pointer" onClick={() => { setIndex(1); }}>
          <span className="text-[14px]">⌄</span>
        </div>
      </div>
    </div>,

    // 1: BANNER SECUNDÁRIO
    <div key="sec1" className="relative w-full h-full flex flex-col justify-end items-center pb-12 bg-[#f7f6f2]">
      <div className="absolute inset-0 z-0 bg-neutral-200">
        <img src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=2000" alt="Tangerine Temptation" className="w-full h-full object-cover object-center contrast-110 saturate-50" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
      </div>
      <div className="relative text-center text-white z-10 flex flex-col items-center">
        <h2 className="text-[11px] tracking-[0.2em] font-bold uppercase mb-1">Tangerine Temptation</h2>
        <Link to="/category/ready-to-wear" className="text-[10px] tracking-widest uppercase hover:opacity-70 transition-opacity">Descobrir</Link>
      </div>
    </div>,

    // 2: DOIS PRODUTOS/DESTAQUES
    <div key="sec2" className="w-full h-full bg-[#f7f6f2] flex flex-col items-center pt-[52px]">
      <div className="w-full h-full flex flex-col md:flex-row gap-4 md:gap-8 items-center justify-center p-6 md:p-12">
        <div className="flex-1 w-full h-1/2 md:h-full flex flex-col pb-4">
          <Link to="/category/ready-to-wear" className="flex-1 w-full relative overflow-hidden group bg-neutral-200">
             <img src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=1000" alt="Ready To Wear" className="w-full h-full object-cover object-top grayscale contrast-110 group-hover:scale-105 transition-transform duration-1000" />
          </Link>
          <div className="pt-6 text-center text-[#1a1a1a]">
             <h2 className="text-[11px] tracking-[0.2em] font-bold uppercase mb-1">Ready To Wear</h2>
             <Link to="/category/ready-to-wear" className="text-[10px] tracking-widest uppercase hover:opacity-50 transition-opacity">Explorar</Link>
          </div>
        </div>
        <div className="flex-1 w-full h-1/2 md:h-full flex flex-col pb-4">
          <Link to="/category/shoes" className="flex-1 w-full relative overflow-hidden group bg-neutral-200">
             <img src="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&q=80&w=1000" alt="Sapatos" className="w-full h-full object-cover object-top grayscale contrast-110 group-hover:scale-105 transition-transform duration-1000" />
          </Link>
          <div className="pt-6 text-center text-[#1a1a1a]">
             <h2 className="text-[11px] tracking-[0.2em] font-bold uppercase mb-1">Sapatos</h2>
             <Link to="/category/shoes" className="text-[10px] tracking-widest uppercase hover:opacity-50 transition-opacity">Descobrir</Link>
          </div>
        </div>
      </div>
    </div>,

    // 3: BANNER COM ANIMAÇÃO DA MARCA
    <div key="sec3" className="w-full h-full bg-black overflow-hidden">
      <FilmStrip className="h-full w-full" />
    </div>,

    // 4: FOOTER
    <div key="sec4" className="w-full h-full relative flex flex-col justify-end pb-0 bg-[#1a1a1a]">
      <div className="absolute inset-0 w-full h-full">
        <img 
          src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=2000" 
          alt="Ju Rudolph Brand" 
          className="w-full h-full object-cover grayscale contrast-125 focus:scale-105 transition-transform duration-1000" 
        />
      </div>
      <div className="absolute inset-0 bg-black/40"></div>
      <div className="relative z-10 flex-grow flex items-center justify-center p-12 text-center text-white">
        <div className="max-w-xl">
           <h3 className="text-[11px] tracking-[0.25em] uppercase mb-4 font-bold text-white">Ju Rudolph Brand</h3>
           <p className="text-[10px] tracking-widest leading-loose">
             Descubra coleções exclusivas desenhadas no ateliê em Paris. Artesanato de luxo e alfaiataria impecável.
           </p>
        </div>
      </div>
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  ];

  return (
    <div className="fixed inset-0 w-full h-[100dvh] bg-[#f7f6f2] z-0 overflow-hidden">
      {sections.map((section, idx) => (
        <motion.div
          key={idx}
          initial={false}
          animate={{
            y: idx <= index ? "0%" : "100%",
          }}
          transition={{
            duration: 0.9,
            ease: [0.76, 0, 0.24, 1]
          }}
          style={{ zIndex: idx }}
          className="absolute inset-0 w-full h-full bg-[#f7f6f2] shadow-[0_-10px_40px_rgba(0,0,0,0.15)]"
        >
          {section}
        </motion.div>
      ))}
    </div>
  );
}
