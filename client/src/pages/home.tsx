import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import IntroSection from "@/components/intro-section";
import MicaSection from "@/components/mica-section";
import ServicesSection from "@/components/services-section";
import TestimonialsSection from "@/components/testimonials-section";
import AboutSection from "@/components/about-section";
import FAQSection from "@/components/faq-section";
import ContactForm from "@/components/contact-form";
import StickyWarningBanner from "@/components/sticky-warning-banner";
import { Card } from "@/components/ui/card";
import { ExternalLink, Calendar, Mail, Lock, MessageCircle, ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";

function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const targetDate = new Date('2025-12-29T12:00:00').getTime();
    
    const updateTimer = () => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance > 0) {
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    updateTimer();
    const timer = setInterval(updateTimer, 1000);

    return () => {
      clearInterval(timer);
    };
  }, []);

  return (
    <div className="bg-black/20 rounded-lg p-4 mb-4 border border-primary/30">
      <div className="grid grid-cols-4 gap-1 sm:gap-2 text-center">
        <div className="bg-primary/20 rounded-lg p-2 sm:p-3">
          <div className="text-xl sm:text-2xl font-bold text-secondary font-mono" data-testid="countdown-days">
            {String(timeLeft.days).padStart(2, '0')}
          </div>
          <div className="text-[10px] sm:text-xs text-white uppercase font-medium">Días</div>
        </div>
        <div className="bg-primary/20 rounded-lg p-2 sm:p-3">
          <div className="text-xl sm:text-2xl font-bold text-secondary font-mono" data-testid="countdown-hours">
            {String(timeLeft.hours).padStart(2, '0')}
          </div>
          <div className="text-[10px] sm:text-xs text-white uppercase font-medium">Horas</div>
        </div>
        <div className="bg-primary/20 rounded-lg p-2 sm:p-3">
          <div className="text-xl sm:text-2xl font-bold text-secondary font-mono" data-testid="countdown-minutes">
            {String(timeLeft.minutes).padStart(2, '0')}
          </div>
          <div className="text-[10px] sm:text-xs text-white uppercase font-medium">Min</div>
        </div>
        <div className="bg-primary/20 rounded-lg p-2 sm:p-3">
          <div className="text-xl sm:text-2xl font-bold text-secondary font-mono" data-testid="countdown-seconds">
            {String(timeLeft.seconds).padStart(2, '0')}
          </div>
          <div className="text-[10px] sm:text-xs text-white uppercase font-medium">Seg</div>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="bg-background text-foreground antialiased">
      <Navigation />
      <StickyWarningBanner />
      
        <main>
          <HeroSection />
          <MicaSection />
          <IntroSection />
          <ServicesSection />
          <TestimonialsSection />
        
          {/* Important Notice */}
          <section className="py-4">
            <div className="max-w-4xl mx-auto px-4">
              <div className="bg-yellow-500 text-black py-4 px-6 rounded-lg text-center shadow-xl">
                <div className="text-base font-medium">
                  <span className="text-2xl mr-2">⚠️</span><span className="font-bold text-lg">IMPORTANTE: NO DOY CONSEJOS DE INVERSIÓN, SOLO ACOMPAÑO EN EL PROCESO</span>
                </div>
                <div className="text-sm mt-3 max-w-2xl mx-auto">
                  Me baso en mi experiencia para evitar que seas estafado o pierdas dinero por desconocimiento
                </div>
              </div>
            </div>
          </section>
          
          {/* Pricing Section */}
          <section id="precios" className="py-8 bg-gradient-to-r from-primary/10 to-secondary/10 scroll-mt-24">
            <div className="max-w-4xl mx-auto text-center px-4">
              <Card className="bg-card p-8 border-border shadow-xl">
                <h3 className="text-2xl font-bold mb-4">Precio Sesión</h3>
                <div className="flex items-center justify-center space-x-4 mb-4">
                  <span className="text-4xl font-bold line-through text-white opacity-50">90€</span>
                  <div className="bg-destructive text-destructive-foreground px-4 py-2 rounded-lg text-sm font-semibold">
                    30% descuento
                  </div>
                </div>
                <div className="text-5xl font-bold text-white mb-4">63€</div>
                <p className="text-accent font-semibold mb-2">¡Promoción de Lanzamiento!</p>
                <div className="bg-primary/20 p-6 rounded-lg border border-primary/30 mb-6 text-center">
                  <p className="text-white font-bold text-xl mb-6">
                    ¡Aprovecha nuestra promoción de lanzamiento!
                  </p>
                  <a 
                    href="https://calendly.com/cripto_facil/" 
                    target="_blank"
                    className="bg-secondary text-black px-8 py-4 rounded-lg text-lg font-semibold hover:bg-secondary/90 transition-all transform hover:scale-105 inline-block animate-pulse-glow"
                    data-testid="button-reserva-cita"
                  >
                    ¡Reserva ya tu cita!
                  </a>
                </div>
                <div className="bg-secondary/30 p-4 rounded-lg border border-secondary/40 mb-6">
                  <p className="text-sm text-white font-semibold mb-3">
                    ABRE UNA CUENTA CON NUESTRO ENLACE DE REFERIDOS Y CONSIGUE <span className="text-orange-500 font-bold">20€ DE RECOMPENSA</span> CON BIT2ME AL HACER UNA COMPRA DE MÍNIMO 100€ EN CRIPTOMONEDAS.
                  </p>
                  <a
                    href="https://app.bit2me.com/register?prm=REFJUN26&utm_medium=app&utm_source=new_ref&utm_campaign=lc_referentes_clasico&mkt_kind=referral&code=GJM-3KO-PM3"
                    target="_blank"
                    className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors inline-flex items-center gap-2 animate-fluctuate"
                    data-testid="link-bit2me-referral"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Registrarse en Bit2Me
                  </a>
                </div>
                <div className="space-y-4 text-left text-white">
                  <div className="flex items-center gap-3">
                    <Lock className="w-5 h-5 text-secondary flex-shrink-0" />
                    <span>Sesión personalizada 1:1 (60-90 minutos)</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <MessageCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                    <span>Consultas de seguimiento durante 30 días</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <ArrowRight className="w-5 h-5 text-secondary flex-shrink-0" />
                    <span>Configuración de wallet y primera compra guiada</span>
                  </div>
                </div>
              </Card>
            </div>
          </section>

          <AboutSection />
          <FAQSection />
          <ContactForm />
        </main>

        {/* Footer */}
        <footer className="bg-card text-card-foreground py-8 border-t border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              <div>
                <h3 className="text-xl font-bold gradient-text mb-4">Cripto Fácil</h3>
                <p className="text-muted-foreground mb-4">
                  Tu guía de confianza para entrar al mundo de las criptomonedas de forma segura y educada.
                </p>
                <div className="flex items-center gap-2">
                  <a href="mailto:asesoriacriptofacil@gmail.com" className="text-muted-foreground hover:text-accent transition-colors flex items-center gap-2" data-testid="link-footer-email">
                    <Mail className="h-5 w-5" />
                    <span className="text-sm">asesoriacriptofacil@gmail.com</span>
                  </a>
                </div>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Servicios</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li><a href="#servicios" className="hover:text-primary transition-colors" data-testid="link-services">Sesiones 1:1</a></li>
                  <li><a href="#servicios" className="hover:text-primary transition-colors" data-testid="link-wallet-config">Configuración de Wallets</a></li>
                  <li><a href="#servicios" className="hover:text-primary transition-colors" data-testid="link-security">Asesoramiento en Seguridad</a></li>
                  <li><a href="#servicios" className="hover:text-primary transition-colors" data-testid="link-support">Soporte Continuo</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Enlaces Rápidos</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li><a href="#proceso" className="hover:text-primary transition-colors" data-testid="link-process">Cómo funciona</a></li>
                  <li><a href="#precios" className="hover:text-primary transition-colors" data-testid="link-pricing">Precios</a></li>
                  <li><a href="#faq" className="hover:text-primary transition-colors" data-testid="link-faq">Preguntas Frecuentes</a></li>
                  <li><a href="https://calendly.com/cripto_facil/" className="hover:text-primary transition-colors" data-testid="link-book-appointment">Reservar Cita</a></li>
                </ul>
              </div>
            </div>
            <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
              <p>&copy; 2025 SoldIA - Soluciones digitales. Todos los derechos reservados. | No proporcionamos consejos de inversión.</p>
            </div>
          </div>
        </footer>
    </div>
  );
}