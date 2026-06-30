export default function HeroSection() {
  return (
    <section id="hero" className="w-full bg-black scroll-mt-24 pt-[110px] md:pt-[126px]">
      <div className="relative group w-full bg-black leading-none">
        <a
          href="https://app.bit2me.com/register?prm=REFJUN26&utm_medium=app&utm_source=new_ref&utm_campaign=lc_referentes_clasico&mkt_kind=referral&code=GJM-3KO-PM3"
          target="_blank"
          rel="noopener noreferrer"
          className="block cursor-pointer leading-none max-w-[650px] mx-auto"
          data-testid="link-banner-bit2me-mica"
        >
          <picture className="block leading-none">
            <source media="(min-width: 768px)" srcSet="/banner-bit2me-mica.png" />
            <img
              src="/banner-bit2me-mica-mobile.png"
              alt="Protégete con la ley MICA y gana 20€ de recompensa con Bit2Me"
              className="w-full h-auto rounded-none shadow-lg"
              data-testid="banner-bit2me-mica"
            />
          </picture>
        </a>
      </div>
    </section>
  );
}
