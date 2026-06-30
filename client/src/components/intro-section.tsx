import { Users, Headphones } from "lucide-react";

export default function IntroSection() {
  return (
    <section className="py-4 md:py-6 bg-black">
      <div className="flex flex-col items-center justify-center text-center w-full max-w-5xl mx-auto px-4">
        <h2
          className="neon-text font-black text-4xl mb-2"
          style={{
            textShadow:
              "2px 2px 4px rgba(34, 197, 94, 0.8), 4px 4px 8px rgba(22, 163, 74, 0.6), 6px 6px 12px rgba(21, 128, 61, 0.4)",
          }}
        >
          Asesoría Cripto Fácil
        </h2>

        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
          <span className="gradient-text">Cripto fácil</span>
          <br />
          <span className="text-white text-2xl md:text-3xl font-black leading-tight shadow-sm">
            Tu primer paso seguro en el ecosistema cripto
          </span>
        </h1>

        <p className="text-2xl text-white mb-6 max-w-2xl font-bold shadow-sm">
          Te acompañamos personalmente para que te introduzcas en el ecosistema
          de criptoactivos de forma segura y confiable. Desde cero hasta tu
          primera compra u otro tipo de operaciones si ya te has iniciado.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <a
            href="#precios"
            className="bg-secondary text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-secondary/90 transition-all transform hover:scale-105 crypto-glow"
            data-testid="button-comenzar-ahora"
          >
            Comenzar Ahora
          </a>
          <a
            href="#proceso"
            className="bg-primary text-primary-foreground px-8 py-4 rounded-lg text-lg font-semibold hover:bg-primary/90 transition-all transform hover:scale-105 crypto-glow"
            data-testid="button-ver-proceso"
          >
            Ver Proceso
          </a>
        </div>

        <div className="flex items-center justify-center text-lg text-white font-bold">
          <div className="flex items-center px-6">
            <Users className="text-white mr-2 h-4 w-4" />
            <span className="font-bold">Acompañamiento Personal</span>
          </div>
          <div className="flex items-center px-6 border-l border-white/30">
            <Headphones className="text-white mr-2 h-4 w-4" />
            Soporte Continuo
          </div>
        </div>

        <p className="text-white text-base font-bold mt-4">
          Asesoría personalizada para principiantes
        </p>
      </div>
    </section>
  );
}
