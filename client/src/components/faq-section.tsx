import { useState } from "react";
import { Card } from "@/components/ui/card";
import { ChevronDown } from "lucide-react";

export default function FAQSection() {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const faqItems = [
    {
      question: "¿Necesito conocimientos previos sobre criptomonedas?",
      answer: "No, el servicio está diseñado específicamente para principiantes. Te guiaremos desde cero y explicaremos cada paso de forma clara y sencilla."
    },
    {
      question: "¿Cuánto dinero necesito para empezar?",
      answer: "Puedes empezar con tan solo 1€. Durante la sesión te explicaremos diferentes opciones según tu presupuesto y objetivos."
    },
    {
      question: "¿Das consejos de inversión?",
      answer: "No, no damos consejos de inversión. Nos enfocamos en enseñarte a usar las plataformas de forma segura y a entender los procesos básicos."
    },
    {
      question: "¿Cuánto dura la sesión?",
      answer: "La sesión dura alrededor de 1 hora a 1 hora y media, dependiendo de tus necesidades específicas y el ritmo que prefieras para aprender."
    },
    {
      question: "¿Qué pasa si tengo problemas después de la sesión?",
      answer: "Tendrás acceso al canal de Telegram exclusivo mediante bots que te enlazarán con tutoriales rápidos sobre lo aprendido en Cripto Fácil y correo electrónico con respuesta dentro de las siguientes 24h para otro tipo de problemas. Próximamente también soporte por agente IA. El canal de Telegram se proporcionará durante la sesión."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  return (
    <section id="faq" className="py-6 bg-card/30 scroll-mt-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">Preguntas Frecuentes</h2>
          <p className="text-xl text-muted-foreground">Resolvemos tus dudas más comunes</p>
        </div>

        <div className="space-y-2">
          {faqItems.map((item, index) => (
            <Card key={index} className="bg-card border-border overflow-hidden">
              <button 
                className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-muted/50 transition-colors"
                onClick={() => toggleFAQ(index)}
                data-testid={`button-faq-${index}`}
              >
                <span className="font-semibold">{item.question}</span>
                <ChevronDown 
                  className={`h-5 w-5 transition-transform ${
                    openItems.includes(index) ? 'rotate-180' : ''
                  }`} 
                />
              </button>
              {openItems.includes(index) && (
                <div className="px-6 pb-4 text-muted-foreground" data-testid={`text-faq-answer-${index}`}>
                  {item.answer}
                </div>
              )}
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
