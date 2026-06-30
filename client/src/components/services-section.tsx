import { Card } from "@/components/ui/card";
import { Users, Shield, Headphones, Settings, Wallet, Handshake, ArrowLeftRight, BarChart3, TrendingUp } from "lucide-react";

export default function ServicesSection() {
  return (
    <>
      {/* Main Services Section */}
      <section id="proceso" className="py-6 bg-background scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">¿Qué incluye el servicio?</h2>
            <p className="text-2xl text-muted-foreground max-w-3xl mx-auto">
              Un acompañamiento completo y personalizado para que tengas éxito en tu primera experiencia cripto
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Service Card 1 */}
            <Card className="bg-card p-8 border-border hover:border-primary/50 transition-all hover:shadow-xl crypto-glow">
              <div className="bg-primary/10 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                <Users className="text-primary h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Acompañamiento Personal</h3>
              <p className="text-muted-foreground">Sesión 1:1 por Google Meet para guiarte paso a paso en tu primera experiencia con criptomonedas y si ya te has iniciado te ayudamos a avanzar con otro tipo de operaciones más complejas</p>
            </Card>

            {/* Service Card 2 */}
            <Card className="bg-card p-8 border-border hover:border-secondary/50 transition-all hover:shadow-xl">
              <div className="bg-secondary/10 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                <Shield className="text-secondary h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Asesoramiento en Seguridad</h3>
              <p className="text-muted-foreground">Aprende las mejores prácticas de seguridad para proteger tus activos digitales</p>
            </Card>

            {/* Service Card 3 */}
            <Card className="bg-card p-8 border-border hover:border-accent/50 transition-all hover:shadow-xl">
              <div className="bg-accent/10 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                <Headphones className="text-accent h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Soporte Continuo</h3>
              <p className="text-muted-foreground">Canal de Telegram exclusivo y soporte por correo electrónico durante y después del proceso</p>
            </Card>

            {/* Service Card 4 */}
            <Card className="bg-card p-8 border-border hover:border-primary/50 transition-all hover:shadow-xl">
              <div className="bg-primary/10 w-16 h-16 rounded-lg flex items-center justify-center mb-6">
                <Settings className="text-primary h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-4">Configuración Completa</h3>
              <p className="text-muted-foreground">Te acompañamos durante todo el proceso, ya sea iniciación, configuración de cool wallet u otro tipo de operaciones cripto con soporte añadido tras la sesión</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Detailed Service Info */}
      <section className="py-6 bg-card/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-4 items-center">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1521791136064-7986c2920216?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="Asesoría personalizada en criptomonedas - Sesión 1 a 1 por Google Meet" 
                className="rounded-2xl shadow-xl" 
              />
            </div>
            <div>
              <Card className="bg-card p-8 border-border shadow-xl">

                <div className="space-y-2 mb-4">
                  <h4 className="font-semibold text-foreground">Lo que incluye:</h4>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start">✅ Sesión 1:1 por Google Meet personalizada</li>
                    <li className="flex items-start">✅ Acompañamiento para abrir tu primera cuenta</li>
                    <li className="flex items-start">✅ Guía para realizar tus primeras compras</li>
                    <li className="flex items-start">✅ Asesoramiento completo en seguridad</li>
                    <li className="flex items-start">✅ Canal de Telegram exclusivo</li>
                    <li className="flex items-start">✅ Soporte por correo electrónico</li>
                  </ul>
                </div>

                <a 
                  href="#precios" 
                  className="bg-primary text-primary-foreground px-8 py-4 rounded-lg text-lg font-semibold hover:bg-primary/90 transition-all transform hover:scale-105 w-full block text-center crypto-glow"
                  data-testid="button-reserve-session"
                >
                  Reservar Sesión Ahora
                </a>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-6 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">Servicios Adicionales</h2>
            <p className="text-xl text-white">
              Otros servicios de asesoría
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-4 max-w-4xl mx-auto">
            <Card className="bg-card p-6 border-border hover:border-primary/50 transition-colors">
              <Wallet className="text-primary h-8 w-8 mb-4" />
              <h3 className="text-lg font-semibold mb-2">Configuración de billeteras frías</h3>
              <p className="text-white text-sm">Hardware wallets para máxima seguridad</p>
            </Card>
            
            <Card className="bg-card p-6 border-border hover:border-secondary/50 transition-colors">
              <Handshake className="text-secondary h-8 w-8 mb-4" />
              <h3 className="text-lg font-semibold mb-2">Préstamos cripto (P2P)</h3>
              <p className="text-white text-sm">Asesoramiento en operaciones peer-to-peer. Te ayudamos a realizar estas operaciones aconsejando la mejor ruta según tus necesidades</p>
            </Card>
            
            <Card className="bg-card p-6 border-border hover:border-accent/50 transition-colors">
              <ArrowLeftRight className="text-accent h-8 w-8 mb-4" />
              <h3 className="text-lg font-semibold mb-2">Compra-venta de criptomonedas</h3>
              <p className="text-white text-sm">Trading básico e intermedio</p>
            </Card>
            
            <Card className="bg-card p-6 border-border hover:border-primary/50 transition-colors">
              <ArrowLeftRight className="text-primary h-8 w-8 mb-4" />
              <h3 className="text-lg font-semibold mb-2">Intercambios (SWAP)</h3>
              <p className="text-white text-sm">Cambio entre criptomonedas diferentes</p>
            </Card>
            
          </div>
        </div>
      </section>
    </>
  );
}
