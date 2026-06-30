import { Card } from "@/components/ui/card";
import { Video, GraduationCap, Shield, MessageCircle, Calendar } from "lucide-react";
import { useState, useEffect } from "react";

export default function PricingSection() {
  const [discountedPrice, setDiscountedPrice] = useState(63);
  const originalPrice = 90;

  useEffect(() => {
    // Price counter animation (just for demonstration)
    const interval = setInterval(() => {
      setDiscountedPrice(prev => prev === 63 ? 63 : 63);
    }, 1000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="precios" className="py-10 bg-gradient-to-br from-card to-muted/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">¿Listo para empezar?</h2>
        <p className="text-xl text-white mb-12">
          Reserva tu sesión personalizada y comienza tu viaje en el mundo cripto de forma segura
        </p>

        <Card className="bg-card p-8 border-border shadow-2xl max-w-md mx-auto crypto-glow">
          <div className="text-center mb-8">
            <div className="text-6xl mb-4">🚀</div>
            <h3 className="text-2xl font-bold mb-2">Sesión Personalizada</h3>
            <p className="text-white">Todo lo que necesitas para empezar</p>
          </div>

          <div className="mb-8">
            <div className="text-5xl font-bold gradient-text mb-2" data-testid="text-discounted-price">{discountedPrice}€</div>
            <div className="text-sm text-white line-through">Precio original: {originalPrice}€</div>
            <div className="bg-destructive text-destructive-foreground px-3 py-1 rounded-full text-sm font-semibold inline-block mt-2">
              30% de descuento
            </div>
          </div>

          <div className="space-y-4 mb-8 text-left">
            <div className="flex items-center">
              <Video className="text-primary mr-3 h-5 w-5" />
              <span className="text-sm">Sesión 1:1 por Google Meet</span>
            </div>
            <div className="flex items-center">
              <GraduationCap className="text-secondary mr-3 h-5 w-5" />
              <span className="text-sm">Guía completa desde cero</span>
            </div>
            <div className="flex items-center">
              <Shield className="text-accent mr-3 h-5 w-5" />
              <span className="text-sm">Asesoramiento en seguridad</span>
            </div>
            <div className="flex items-center">
              <MessageCircle className="text-primary mr-3 h-5 w-5" />
              <span className="text-sm">Canal Telegram exclusivo</span>
            </div>
          </div>

          <a 
            href="https://calendly.com/cripto_facil/" 
            target="_blank" 
            className="bg-primary text-primary-foreground px-8 py-4 rounded-lg text-lg font-semibold hover:bg-primary/90 transition-all transform hover:scale-105 w-full block text-center crypto-glow"
            data-testid="button-calendly-main"
          >
            <Calendar className="mr-2 h-5 w-5 inline" />
            Reservar Sesión en Calendly
          </a>
          <p className="text-xs text-white mt-4">El pago se solicita al confirmar la reserva</p>
        </Card>
      </div>
    </section>
  );
}
