import { useState, useEffect } from "react";
import { Menu, X, Newspaper, ExternalLink } from "lucide-react";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    // Force fixed positioning on mobile devices
    const nav = document.querySelector('nav') as HTMLElement;
    if (nav) {
      nav.style.position = 'fixed';
      nav.style.top = '0';
      nav.style.left = '0';
      nav.style.right = '0';
      nav.style.width = '100%';
      nav.style.zIndex = '9999';
      nav.style.transform = 'translate3d(0, 0, 0)';
      nav.style.webkitTransform = 'translate3d(0, 0, 0)';
      nav.style.backfaceVisibility = 'hidden';
      nav.style.webkitBackfaceVisibility = 'hidden';
    }
  }, []);

  return (
    <nav className="w-full z-[9999] h-20 md:h-24 bg-black border-b border-white/10"
         style={{
           position: 'fixed',
           top: 0,
           left: 0,
           right: 0,
           zIndex: 9999,
           transform: 'translate3d(0, 0, 0)',
           WebkitTransform: 'translate3d(0, 0, 0)',
           backfaceVisibility: 'hidden',
           WebkitBackfaceVisibility: 'hidden'
         }}>
      <div className="w-full px-4 sm:px-6 lg:px-8 h-full">
        <div className="flex justify-between items-center h-full">
          {/* Logo SoldIA */}
          <div className="flex items-center space-x-3 shrink-0">
            <div className="h-12 md:h-16 w-auto flex items-center justify-center overflow-visible py-1">
              <img
                src="/logo-frame.png"
                alt="SoldIA"
                className="h-12 md:h-16 w-auto object-contain logo-neon-glow"
              />
            </div>
            <div className="hidden sm:block">
              <span className="text-white/80 text-xs md:text-sm">Asesoría cripto de </span>
              <span className="text-xs md:text-sm font-bold" style={{
                color: '#00d4ff',
                textShadow: '0 0 5px #00d4ff, 0 0 10px #00d4ff, 0 0 20px #0099cc, 0 0 30px #0099cc'
              }}>SoldIA</span>
            </div>
          </div>

          {/* Noticiero Bit2Me - Centro */}
          <div className="flex-1 flex justify-center px-2">
            <a
              href="https://news.bit2me.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full px-3 py-1.5 shadow-lg transform hover:scale-105 transition-all duration-300 crypto-glow animate-fluctuate max-w-[200px] md:max-w-none"
              style={{ background: 'linear-gradient(to right, #0055FF, #0044DD)' }}
              data-testid="link-bit2me-news"
            >
              <div className="bg-white/20 rounded-full p-1">
                <Newspaper className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="text-white font-semibold text-xs whitespace-nowrap">
                Noticiero Bit2Me
              </span>
              <ExternalLink className="w-3 h-3 text-white/80 shrink-0" />
            </a>
          </div>
          
          {/* Hamburger */}
          <button 
            className="text-white flex items-center p-2 hover:bg-white/10 rounded-md transition-colors shrink-0"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            data-testid="button-hamburger-menu"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
        
        {/* Hamburger Menu */}
        {isMenuOpen && (
          <div className="py-4 space-y-4 border-t border-white/10 bg-black">
            <a href="#hero" className="block text-white hover:text-primary transition-colors" data-testid="nav-inicio" onClick={() => setIsMenuOpen(false)}>Inicio</a>
            <a href="#proceso" className="block text-white hover:text-primary transition-colors" data-testid="nav-proceso" onClick={() => setIsMenuOpen(false)}>Proceso</a>
            <a href="#precios" className="block text-white hover:text-primary transition-colors" data-testid="nav-precios" onClick={() => setIsMenuOpen(false)}>Precios</a>
            <a href="#sobre-mi" className="block text-white hover:text-primary transition-colors" data-testid="nav-sobre-mi" onClick={() => setIsMenuOpen(false)}>Sobre mí</a>
            <a href="#faq" className="block text-white hover:text-primary transition-colors" data-testid="nav-faq" onClick={() => setIsMenuOpen(false)}>Preguntas frecuentes</a>
            <a href="#contacto" className="block text-white hover:text-primary transition-colors" data-testid="nav-contactar" onClick={() => setIsMenuOpen(false)}>Contacto</a>
          </div>
        )}
      </div>
    </nav>
  );
}
