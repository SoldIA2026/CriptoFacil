import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Star } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { submitReviewSchema } from "@shared/schema";
import type { SubmitReview } from "@shared/schema";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

export default function ReviewPage() {
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const [token, setToken] = useState<string | null>(null);
  const [tokenValid, setTokenValid] = useState<boolean | null>(null);
  const [validationMessage, setValidationMessage] = useState<string>("");
  const [rating, setRating] = useState<number>(5);
  const [hoveredRating, setHoveredRating] = useState<number>(0);

  const form = useForm<SubmitReview>({
    resolver: zodResolver(submitReviewSchema),
    defaultValues: {
      token: "",
      name: "",
      email: "",
      review: "",
      rating: 5,
    },
  });

  // Prevent Google from indexing this page
  useEffect(() => {
    const metaNoIndex = document.createElement('meta');
    metaNoIndex.name = 'robots';
    metaNoIndex.content = 'noindex, nofollow';
    document.head.appendChild(metaNoIndex);

    return () => {
      document.head.removeChild(metaNoIndex);
    };
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlToken = params.get("token");

    if (!urlToken) {
      setTokenValid(false);
      setValidationMessage("No se proporcionó un token válido");
      return;
    }

    setToken(urlToken);
    form.setValue("token", urlToken);

    fetch(`/api/reviews/validate/${urlToken}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.valid) {
          setTokenValid(true);
          if (data.email) {
            form.setValue("email", data.email);
          }
        } else {
          setTokenValid(false);
          setValidationMessage(data.message || "Token inválido");
        }
      })
      .catch(() => {
        setTokenValid(false);
        setValidationMessage("Error al validar el token");
      });
  }, [form]);

  const submitReviewMutation = useMutation({
    mutationFn: async (data: SubmitReview) => {
      return await apiRequest("POST", "/api/reviews/submit", data);
    },
    onSuccess: () => {
      toast({
        title: "¡Gracias por tu reseña!",
        description: "Tu opinión es muy importante para nosotros. La revisaremos y aparecerá en la web pronto.",
      });
      setTimeout(() => {
        navigate("/");
      }, 2000);
    },
    onError: (error: any) => {
      toast({
        variant: "destructive",
        title: "Error",
        description: error.message || "No se pudo enviar la reseña. Por favor, inténtalo de nuevo.",
      });
    },
  });

  const onSubmit = (data: SubmitReview) => {
    submitReviewMutation.mutate({ ...data, rating });
  };

  if (tokenValid === null) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="p-8 max-w-md w-full text-center">
          <p className="text-muted-foreground">Validando enlace...</p>
        </Card>
      </div>
    );
  }

  if (tokenValid === false) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="p-8 max-w-md w-full text-center">
          <h2 className="text-2xl font-bold mb-4 text-destructive">Enlace Inválido</h2>
          <p className="text-muted-foreground mb-6">{validationMessage}</p>
          <Button onClick={() => navigate("/")} data-testid="button-volver-inicio">
            Volver al Inicio
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-16 px-4">
      <div className="max-w-2xl mx-auto">
        <Card className="p-8">
          <h1 className="text-3xl font-bold mb-2 text-center">⭐ Deja tu Reseña</h1>
          <p className="text-muted-foreground text-center mb-8">
            Tu opinión nos ayuda a mejorar nuestro servicio
          </p>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nombre *</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="Tu nombre" 
                        {...field} 
                        data-testid="input-nombre"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email *</FormLabel>
                    <FormControl>
                      <Input 
                        type="email" 
                        placeholder="tu@email.com" 
                        {...field} 
                        data-testid="input-email"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="space-y-2">
                <FormLabel>Calificación *</FormLabel>
                <div className="flex gap-2 items-center">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => {
                        setRating(star);
                        form.setValue("rating", star);
                      }}
                      onMouseEnter={() => setHoveredRating(star)}
                      onMouseLeave={() => setHoveredRating(0)}
                      className="focus:outline-none transition-transform hover:scale-110"
                      data-testid={`star-${star}`}
                    >
                      <Star
                        className={`w-10 h-10 ${
                          star <= (hoveredRating || rating)
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-gray-300"
                        }`}
                      />
                    </button>
                  ))}
                  <span className="ml-2 text-sm text-muted-foreground">
                    {rating} de 5 estrellas
                  </span>
                </div>
              </div>

              <FormField
                control={form.control}
                name="review"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tu Reseña *</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Cuéntanos tu experiencia con Cripto Fácil..."
                        className="min-h-[150px]"
                        {...field}
                        data-testid="textarea-resena"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button
                type="submit"
                className="w-full"
                disabled={submitReviewMutation.isPending}
                data-testid="button-enviar-resena"
              >
                {submitReviewMutation.isPending ? "Enviando..." : "Enviar Reseña"}
              </Button>
            </form>
          </Form>
        </Card>
      </div>
    </div>
  );
}
