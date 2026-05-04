import { useParams, Link } from "react-router-dom";
import { PRODUCTS } from "../data/mock";
import { motion } from "framer-motion";

export default function Category() {
  const { name } = useParams();
  const categoryName = name?.replace("-", " ") || "Collection";
  
  return (
    <div className="flex flex-col min-h-screen bg-[#f7f6f2] font-sans text-[#1a1a1a]">
      {/* Category Landing Area */}
      <section className="pt-24 pb-12 px-6 md:px-12 text-center border-b border-black/5">
        <h1 className="text-sm md:text-base tracking-[0.4em] uppercase font-serif font-light mb-8">{categoryName}</h1>
        
        {/* Editorial style images side-by-side */}
        <div className="flex flex-col md:flex-row gap-8 mt-12 mb-8 max-w-5xl mx-auto">
           <motion.div 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.8 }}
             className="flex-1"
           >
             <div className="aspect-[3/4] bg-neutral-200 overflow-hidden group">
               <img src="https://images.unsplash.com/photo-1550614000-4b95d4ed79fe?auto=format&fit=crop&q=80&w=800" alt="Editorial 1" className="w-full h-full object-cover grayscale contrast-110 group-hover:scale-105 transition-transform duration-1000" />
             </div>
             <p className="text-[9px] tracking-[0.2em] uppercase mt-4 text-left opacity-70">Novas Arquiteturas</p>
           </motion.div>
           <motion.div 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.8, delay: 0.2 }}
             className="flex-1 md:mt-24"
           >
             <div className="aspect-[3/4] bg-neutral-200 overflow-hidden group">
               <img src="https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=800" alt="Editorial 2" className="w-full h-full object-cover grayscale contrast-110 group-hover:scale-105 transition-transform duration-1000" />
             </div>
             <p className="text-[9px] tracking-[0.2em] uppercase mt-4 text-left opacity-70">Seleção Noturna</p>
           </motion.div>
        </div>
      </section>

      {/* Product Grid Area */}
      <section className="p-6 md:p-12">
        <div className="flex justify-end mb-8 text-[10px] tracking-[0.2em] uppercase gap-8">
           <button className="hover:opacity-50 transition-opacity flex items-center gap-2">
             Filtrar <span className="text-[8px]">▼</span>
           </button>
           <button className="hover:opacity-50 transition-opacity flex items-center gap-2">
             Ordenar <span className="text-[8px]">▼</span>
           </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-16">
          {PRODUCTS.map((p, idx) => (
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "0px 0px -100px 0px" }}
              transition={{ duration: 0.6, delay: (idx % 3) * 0.1 }}
              key={p.id} 
            >
              <Link to={`/product/${p.id}`} className="group block cursor-pointer">
                <div className="aspect-[3/4] bg-neutral-200 mb-4 overflow-hidden">
                  <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover grayscale contrast-110 group-hover:scale-105 transition-all duration-700 group-hover:opacity-90" />
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h5 className="text-[10px] tracking-[0.25em] uppercase font-semibold">{p.name}</h5>
                    <p className="text-[9px] tracking-widest text-black/50 uppercase mt-1">{p.category}</p>
                  </div>
                  <span className="text-[10px] tracking-widest">R$ {p.price.toLocaleString('pt-BR')}</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
