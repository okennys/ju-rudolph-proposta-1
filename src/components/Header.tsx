import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  useEffect(() => {
    const handleTheme = (e: any) => {
      setTheme(e.detail);
    };
    window.addEventListener('headerTheme', handleTheme);
    return () => window.removeEventListener('headerTheme', handleTheme);
  }, []);

  const handleMouseEnter = (menu: string) => {
    setActiveMenu(menu);
  };

  const handleMouseLeave = () => {
    setActiveMenu(null);
  };

  const isDarkHome = isHome && theme === 'dark' && !activeMenu;

  const headerClasses = `h-[52px] flex items-center px-6 md:px-12 shrink-0 z-[100] fixed top-0 w-full transition-colors duration-500 ${
    activeMenu
      ? "border-b border-black/5 bg-white/95 backdrop-blur-md text-[#1a1a1a]"
      : isHome
        ? (theme === 'dark' ? "bg-transparent text-white" : "bg-transparent text-[#1a1a1a]")
        : "border-b border-black/5 bg-white/95 backdrop-blur-md text-[#1a1a1a]"
  }`;

  return (
    <>
      <header
        className={headerClasses}
        onMouseLeave={handleMouseLeave}
      >
        <nav className="hidden md:flex flex-1 gap-8 text-[10px] tracking-[0.2em] uppercase font-medium">
          <div
            className="h-full flex items-center cursor-pointer hover:opacity-50 transition-opacity"
            onMouseEnter={() => handleMouseEnter("women")}
          >
            Feminino
          </div>
          <Link
            to="/category/collections"
            className={`h-full flex items-center hover:opacity-50 transition-opacity border-b-2 border-transparent ${isDarkHome ? 'hover:border-white' : 'hover:border-black'}`}
          >
            Coleções
          </Link>
          <Link
            to="/category/stories"
            className="h-full flex items-center hover:opacity-50 transition-opacity"
          >
            Editorial
          </Link>
        </nav>
        <div className="flex-1 text-center md:text-center text-left">
          <Link
            to="/"
            className="text-lg md:text-xl tracking-[0.3em] font-serif uppercase select-none inline-block hover:opacity-60 transition-opacity"
          >
            JU RUDOLPH BRAND
          </Link>
        </div>
        <nav className="flex-1 flex justify-end gap-6 md:gap-8 text-[10px] tracking-[0.2em] uppercase font-medium">
          <button className="hover:opacity-50 transition-opacity">Buscar</button>
          <button className="hover:opacity-50 transition-opacity">Sacola (0)</button>
        </nav>

        {/* Mega Menu Overlay */}
        <AnimatePresence>
          {activeMenu && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="absolute top-[52px] left-0 w-full bg-white/95 backdrop-blur-md border-b border-black/5 p-12 z-40"
              onMouseEnter={() => setActiveMenu(activeMenu)}
            >
              <div className="grid grid-cols-2 md:grid-cols-5 gap-12 max-w-7xl mx-auto">
                <div className="space-y-4">
                  <h4 className="text-[10px] tracking-widest font-bold uppercase mb-6 underline underline-offset-8">
                    Prêt-à-Porter
                  </h4>
                  <ul className="text-[10px] tracking-widest uppercase space-y-3 opacity-60">
                    <li><Link to="/category/ready-to-wear" className="hover:opacity-100 transition-opacity">Ver Tudo</Link></li>
                    <li><Link to="/category/jackets" className="hover:opacity-100 transition-opacity">Jaquetas</Link></li>
                    <li><Link to="/category/dresses" className="hover:opacity-100 transition-opacity">Vestidos</Link></li>
                    <li><Link to="/category/t-shirts" className="hover:opacity-100 transition-opacity">Camisetas</Link></li>
                    <li><Link to="/category/knitwear" className="hover:opacity-100 transition-opacity">Malhas</Link></li>
                  </ul>
                </div>
                <div className="space-y-4">
                  <h4 className="text-[10px] tracking-widest font-bold uppercase mb-6">Bolsas</h4>
                  <ul className="text-[10px] tracking-widest uppercase space-y-3 opacity-60">
                    <li><Link to="/category/bags" className="hover:opacity-100 transition-opacity">Nova Coleção</Link></li>
                    <li><Link to="/category/bags" className="hover:opacity-100 transition-opacity">Bolsas de Ombro</Link></li>
                    <li><Link to="/category/bags" className="hover:opacity-100 transition-opacity">Bolsas Tote</Link></li>
                    <li><Link to="/category/bags" className="hover:opacity-100 transition-opacity">Clutches</Link></li>
                  </ul>
                </div>
                <div className="hidden md:flex col-span-3 justify-end">
                  <div className="w-64 h-80 bg-neutral-100 relative overflow-hidden group cursor-pointer">
                    <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=400')] bg-cover bg-center grayscale group-hover:scale-105 transition-transform duration-700"></div>
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500"></div>
                    <div className="absolute bottom-4 left-4 text-white text-[9px] tracking-widest uppercase font-bold">
                      Coleção Primavera 24
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
