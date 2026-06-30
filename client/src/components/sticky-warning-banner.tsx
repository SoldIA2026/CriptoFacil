import { useEffect } from "react";

export default function StickyWarningBanner() {
  useEffect(() => {
    const banner = document.querySelector('[data-banner="warning"]') as HTMLElement;
    const nav = document.querySelector('nav') as HTMLElement;
    if (banner && nav) {
      const navHeight = nav.offsetHeight;
      banner.style.position = 'fixed';
      banner.style.top = navHeight + 'px';
      banner.style.left = '0';
      banner.style.right = '0';
      banner.style.width = '100%';
      banner.style.zIndex = '9998';
      banner.style.transform = 'translate3d(0, 0, 0)';
      banner.style.webkitTransform = 'translate3d(0, 0, 0)';
    }
    const handleResize = () => {
      if (banner && nav) {
        banner.style.top = nav.offsetHeight + 'px';
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div
      data-banner="warning"
      className="w-full z-[9998] bg-orange-500 text-white py-2 px-4 overflow-hidden leading-none"
      style={{
        position: 'fixed',
        top: '80px',
        left: 0,
        right: 0,
        zIndex: 9998,
        transform: 'translate3d(0, 0, 0)',
        WebkitTransform: 'translate3d(0, 0, 0)'
      }}>
      <div className="animate-marquee whitespace-nowrap text-sm font-medium">
        ADVERTENCIA: La inversión en criptoactivos no se encuentra completamente regulada, y puede ser no adecuada para el inversor minorista debido a su alta volatilidad. Existe el riesgo de perder la totalidad del capital invertido
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        ADVERTENCIA: La inversión en criptoactivos no se encuentra completamente regulada, y puede ser no adecuada para el inversor minorista debido a su alta volatilidad. Existe el riesgo de perder la totalidad del capital invertido
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
      </div>
    </div>
  );
}