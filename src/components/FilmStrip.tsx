import { motion } from "framer-motion";

interface FilmStripProps {
  className?: string;
}

export default function FilmStrip({ className = "h-[240px] md:h-[400px] w-full" }: FilmStripProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1 }}
      className={`${className} bg-black relative overflow-hidden flex items-center justify-center shrink-0`}
    >
      {/* Vertical Lines Background */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="flex justify-around w-full h-full">
          <motion.div
            animate={{ opacity: [0.4, 0.1, 0.4] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="w-[1px] h-full bg-white"
          />
          <div className="w-[1px] h-full bg-white opacity-10"></div>
          <motion.div
             animate={{ opacity: [0.5, 0.2, 0.5] }}
             transition={{ duration: 4, repeat: Infinity, delay: 1 }}
             className="w-[1px] h-full bg-white"
          />
          <div className="w-[1px] h-full bg-white opacity-20"></div>
          <motion.div
             animate={{ opacity: [0.4, 0.1, 0.4] }}
             transition={{ duration: 2.5, repeat: Infinity, delay: 2 }}
             className="w-[1px] h-full bg-white opacity-40"
          />
          <div className="w-[1px] h-full bg-white opacity-10"></div>
        </div>
      </div>
      <div className="z-10 text-center">
        <h4 className="text-white text-[12px] md:text-[18px] tracking-[0.6em] md:tracking-[0.8em] uppercase font-serif font-light mb-2">
          JU RUDOLPH BRAND
        </h4>
        <p className="text-white/40 text-[8px] md:text-[10px] tracking-[0.4em] uppercase">
          Official Film 2024
        </p>
      </div>
      {/* Cinematic Grain Overlay Effect (CSS) */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:20px_20px] opacity-10"></div>
    </motion.div>
  );
}
