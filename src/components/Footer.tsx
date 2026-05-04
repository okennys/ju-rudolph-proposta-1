export default function Footer() {
  return (
    <footer className="h-[40px] bg-white border-t border-black/5 flex items-center px-6 md:px-12 shrink-0 z-50">
      <div className="flex gap-4 md:gap-8 text-[9px] tracking-[0.2em] uppercase opacity-40">
        <span className="cursor-pointer hover:opacity-100 transition-opacity">Envio para: Brasil</span>
        <span className="cursor-pointer hover:opacity-100 transition-opacity">Atendimento</span>
        <span className="cursor-pointer hover:opacity-100 transition-opacity hidden md:inline">Newsletter</span>
      </div>
      <div className="flex-grow"></div>
      <div className="flex gap-4 md:gap-6 text-[9px] tracking-[0.2em] uppercase opacity-40">
        <a href="#" className="hover:opacity-100 transition-opacity">Instagram</a>
        <a href="#" className="hover:opacity-100 transition-opacity">X</a>
        <a href="#" className="hover:opacity-100 transition-opacity">TikTok</a>
      </div>
    </footer>
  );
}
