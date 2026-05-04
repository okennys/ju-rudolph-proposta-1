import { useState } from "react";
import { useParams } from "react-router-dom";
import { PRODUCTS } from "../data/mock";
import FilmStrip from "../components/FilmStrip";
import { motion, AnimatePresence } from "framer-motion";

export default function Product() {
  const { id } = useParams();
  const product = PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);

  const toggleAccordion = (name: string) => {
    setOpenAccordion(openAccordion === name ? null : name);
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#f7f6f2] font-sans text-[#1a1a1a]">
      {/* Extract ONLY the layout patterns from Design HTML: 62% left / 38% right */}
      <main className="flex-grow flex flex-col md:flex-row pb-12 md:pb-0">
        
        {/* LEFT: GALLERY */}
        <section className="w-full md:w-[62%] relative h-auto md:h-[calc(100vh-52px)] border-b md:border-b-0 md:border-r border-black/5 overflow-y-auto hidden-scrollbar">
          <div className="flex flex-col w-full">
            {product.images.map((img, idx) => (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                key={idx} 
                className="w-full aspect-[3/4] md:h-[calc(100vh-52px)] bg-neutral-200"
              >
                <img src={img} alt={product.name} className="w-full h-full object-cover grayscale contrast-110" />
              </motion.div>
            ))}
          </div>
        </section>

        {/* RIGHT: STICKY PRODUCT INFO */}
        <section className="w-full md:w-[38%] h-auto md:h-[calc(100vh-52px)] flex flex-col pt-12 md:pt-0">
          <div className="p-6 md:p-12 flex-grow overflow-y-auto">
            <div className="mb-12">
              <div className="flex justify-between items-start mb-1">
                <h3 className="text-[11px] tracking-[0.25em] uppercase font-semibold">{product.name}</h3>
                <span className="text-[11px] tracking-widest">R$ {product.price.toLocaleString('pt-BR')}</span>
              </div>
              <p className="text-[10px] text-black/50 uppercase tracking-widest">{product.category} / {product.subcategory}</p>
            </div>

            <div className="space-y-8">
              <div>
                <span className="text-[10px] tracking-[0.2em] uppercase block mb-4">Selecionar Tamanho</span>
                <div className="grid grid-cols-4 md:grid-cols-5 gap-2">
                  {["PP", "P", "M", "G", "GG"].map((size) => (
                    <div 
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`border py-2 text-center text-[10px] tracking-widest cursor-pointer transition-colors ${
                        selectedSize === size ? "border-black bg-black/5" : "border-black/10 hover:border-black/50"
                      }`}
                    >
                      {size}
                    </div>
                  ))}
                </div>
              </div>

              <button className="w-full bg-black text-white py-4 text-[10px] tracking-[0.3em] uppercase font-medium hover:bg-neutral-800 transition-colors">
                Adicionar à Sacola
              </button>

              <button className="w-full border-b border-black text-black py-2 text-[9px] tracking-widest uppercase font-medium hover:opacity-50 transition-opacity">
                Encontrar na Boutique
              </button>

              <div className="pt-8 border-t border-black/5">
                {[
                  { name: "Detalhes", content: product.description },
                  { name: "Materiais", content: "100% Seda. Limpeza a seco apenas. Feito na Itália." },
                  { name: "Envio e Devoluções", content: "Envio expresso gratuito e devoluções gratuitas dentro de 30 dias." }
                ].map((item) => (
                  <div key={item.name} className="border-b border-black/5">
                    <div 
                      onClick={() => toggleAccordion(item.name)}
                      className="flex justify-between items-center py-4 cursor-pointer hover:opacity-60 transition-opacity"
                    >
                      <span className="text-[10px] tracking-widest uppercase">{item.name}</span>
                      <span className="text-xs font-light">{openAccordion === item.name ? "−" : "+"}</span>
                    </div>
                    <AnimatePresence>
                      {openAccordion === item.name && (
                        <motion.div 
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <p className="text-[10px] tracking-widest leading-relaxed uppercase opacity-60 pb-4">
                            {item.content}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="hidden md:block">
            <FilmStrip />
          </div>
        </section>
      </main>
      
      {/* Related / You May Also Like */}
      <section className="border-t border-black/5 p-6 md:p-12">
         <h4 className="text-[10px] tracking-[0.25em] uppercase font-semibold mb-8">Você Também Pode Gostar</h4>
         <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {PRODUCTS.slice(0,4).map((p) => (
              <a href={`/product/${p.id}`} key={p.id} className="group block cursor-pointer">
                <div className="aspect-[3/4] bg-neutral-200 mb-4 overflow-hidden">
                  <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover grayscale contrast-110 group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h5 className="text-[10px] tracking-[0.2em] uppercase">{p.name}</h5>
                    <p className="text-[9px] tracking-widest text-black/50 uppercase mt-1">{p.category}</p>
                  </div>
                  <span className="text-[10px] tracking-widest">R$ {p.price.toLocaleString('pt-BR')}</span>
                </div>
              </a>
            ))}
         </div>
      </section>
    </div>
  );
}
