import { Card } from "@/components/ui/card";
import { Star } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { Review } from "@shared/schema";

export default function TestimonialsSection() {
  const { data: reviews, isLoading } = useQuery<Review[]>({
    queryKey: ["/api/reviews/approved"],
  });

  const approvedReviews = reviews || [];

  if (isLoading) {
    return (
      <section className="py-6 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">Lo que dicen nuestros clientes</h2>
            <p className="text-xl text-muted-foreground">Experiencias reales de personas que han dado sus primeros pasos en cripto</p>
          </div>
          <div className="text-center">
            <p className="text-muted-foreground">Cargando reseñas...</p>
          </div>
        </div>
      </section>
    );
  }

  if (approvedReviews.length === 0) {
    return (
      <section className="py-6 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">Lo que dicen nuestros clientes</h2>
            <p className="text-xl text-muted-foreground">Experiencias reales de personas que han dado sus primeros pasos en cripto</p>
          </div>

          <div className="text-center">
            <Card className="bg-card p-12 border-border max-w-md mx-auto">
              <div className="text-6xl mb-4">💬</div>
              <h3 className="text-xl font-semibold mb-4">Próximamente</h3>
              <p className="text-muted-foreground">
                Próximamente mostraremos las reseñas de quienes ya hemos ayudado más las que recibamos una vez comenzado el servicio de asesoría.
              </p>
            </Card>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="resenas" className="py-6 bg-background scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-4">Lo que dicen nuestros clientes</h2>
          <p className="text-xl text-muted-foreground">Experiencias reales de personas que han dado sus primeros pasos en cripto</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {approvedReviews.map((review) => (
            <Card 
              key={review.id} 
              className="bg-card p-6 border-border hover:border-primary/50 transition-all"
              data-testid={`testimonial-${review.id}`}
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < (review.rating || 0) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                    }`}
                    data-testid={`star-${i}`}
                  />
                ))}
              </div>
              <p className="text-foreground mb-4 italic">"{review.review}"</p>
              <div className="mt-auto">
                <p className="font-semibold text-primary">{review.name}</p>
                <p className="text-sm text-muted-foreground">
                  Cliente verificado
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
