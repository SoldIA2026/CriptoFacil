import { Card } from "@/components/ui/card";

export default function AboutSection() {
  const stats = [];

  return (
    <section id="sobre-mi" className="py-4 bg-background scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-6">Sobre el Consultor</h2>
          <Card className="bg-muted/50 p-8 border-border max-w-2xl mx-auto">
            <p className="text-lg text-white mb-6">
              Con más de 8 años de experiencia en el ecosistema cripto, he ayudado a decenas de personas a dar sus primeros pasos de forma segura. Mi enfoque se centra en la educación y la seguridad, no en promover inversiones arriesgadas.
            </p>
            <blockquote className="text-white italic text-lg border-l-4 border-primary pl-4">
              "Mi objetivo es que tengas la confianza y conocimientos necesarios para moverte en el mundo cripto sin caer en estafas o perder dinero por desconocimiento."
            </blockquote>
          </Card>
        </div>
      </div>
    </section>
  );
}
