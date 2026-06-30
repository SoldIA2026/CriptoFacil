import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Star, Check, X, Clock, Lock, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Link } from "wouter";
import type { Review } from "@shared/schema";

export default function AdminReviews() {
  const { toast } = useToast();
  const [password, setPassword] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const { data: reviews, isLoading, error } = useQuery<Review[]>({
    queryKey: ["/api/reviews/admin", password],
    enabled: isAuthenticated,
    retry: false,
    queryFn: async () => {
      const res = await fetch("/api/reviews/admin", {
        headers: {
          Authorization: `Bearer ${password}`,
        },
      });
      if (!res.ok) throw new Error("Unauthorized");
      return res.json();
    },
  });

  const approveMutation = useMutation({
    mutationFn: async ({ id, approved }: { id: string; approved: boolean }) => {
      const res = await fetch(`/api/reviews/${id}/approve`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${password}`,
        },
        body: JSON.stringify({ approved }),
      });
      if (!res.ok) throw new Error("Failed to approve review");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/reviews/admin"] });
      toast({
        title: "Reseña actualizada",
        description: "El estado de la reseña se ha actualizado correctamente.",
      });
    },
    onError: () => {
      toast({
        variant: "destructive",
        title: "Error",
        description: "No se pudo actualizar la reseña.",
      });
    },
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password) {
      setIsAuthenticated(true);
    }
  };

  // Show login screen if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-8">
        <Card className="w-full max-w-md p-8">
          <div className="flex items-center justify-center mb-6">
            <Lock className="w-12 h-12 text-primary" />
          </div>
          <h1 className="text-2xl font-bold text-center mb-6">
            Panel de Administración
          </h1>
          <p className="text-muted-foreground text-center mb-6">
            Ingresa la contraseña de administrador para acceder
          </p>
          <form onSubmit={handleLogin} className="space-y-4">
            <Input
              type="password"
              placeholder="Contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              data-testid="input-admin-password"
              required
            />
            <Button 
              type="submit" 
              className="w-full"
              data-testid="button-login"
            >
              Acceder
            </Button>
          </form>
        </Card>
      </div>
    );
  }

  // Show error if authentication failed
  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-8">
        <Card className="w-full max-w-md p-8">
          <div className="text-center">
            <X className="w-12 h-12 text-destructive mx-auto mb-4" />
            <h2 className="text-xl font-bold mb-2">Contraseña Incorrecta</h2>
            <p className="text-muted-foreground mb-6">
              La contraseña ingresada no es válida.
            </p>
            <Button 
              onClick={() => {
                setIsAuthenticated(false);
                setPassword("");
              }}
              variant="outline"
            >
              Intentar de nuevo
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background p-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold mb-8">Gestión de Reseñas</h1>
          <p className="text-muted-foreground">Cargando reseñas...</p>
        </div>
      </div>
    );
  }

  const pendingReviews = reviews?.filter((r) => !r.approved && r.tokenUsed) || [];
  const approvedReviews = reviews?.filter((r) => r.approved) || [];
  const tokensUnused = reviews?.filter((r) => !r.tokenUsed) || [];

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Gestión de Reseñas</h1>
          <Link href="/admin/enviar-encuesta">
            <Button data-testid="button-send-survey">
              <Send className="mr-2 h-4 w-4" />
              Enviar Encuesta Manual
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <Clock className="w-8 h-8 text-yellow-500" />
              <div>
                <p className="text-2xl font-bold">{pendingReviews.length}</p>
                <p className="text-sm text-muted-foreground">Pendientes</p>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <Check className="w-8 h-8 text-green-500" />
              <div>
                <p className="text-2xl font-bold">{approvedReviews.length}</p>
                <p className="text-sm text-muted-foreground">Aprobadas</p>
              </div>
            </div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3">
              <Star className="w-8 h-8 text-blue-500" />
              <div>
                <p className="text-2xl font-bold">{tokensUnused.length}</p>
                <p className="text-sm text-muted-foreground">Enlaces sin usar</p>
              </div>
            </div>
          </Card>
        </div>

        <div className="space-y-8">
          {pendingReviews.length > 0 && (
            <div>
              <h2 className="text-2xl font-semibold mb-4 text-yellow-500">⏰ Reseñas Pendientes</h2>
              <div className="space-y-4">
                {pendingReviews.map((review) => (
                  <Card key={review.id} className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="font-semibold text-lg">{review.name}</h3>
                        <p className="text-sm text-muted-foreground">{review.email}</p>
                      </div>
                      <div className="flex gap-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-5 h-5 ${
                              i < (review.rating || 0) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-foreground mb-4">{review.review}</p>
                    <p className="text-xs text-muted-foreground mb-4">
                      Enviado el {new Date(review.createdAt!).toLocaleDateString("es-ES")}
                    </p>
                    <div className="flex gap-2">
                      <Button
                        onClick={() => approveMutation.mutate({ id: review.id, approved: true })}
                        disabled={approveMutation.isPending}
                        className="bg-green-600 hover:bg-green-700"
                        data-testid={`button-aprobar-${review.id}`}
                      >
                        <Check className="w-4 h-4 mr-2" />
                        Aprobar
                      </Button>
                      <Button
                        onClick={() => approveMutation.mutate({ id: review.id, approved: false })}
                        disabled={approveMutation.isPending}
                        variant="destructive"
                        data-testid={`button-rechazar-${review.id}`}
                      >
                        <X className="w-4 h-4 mr-2" />
                        Rechazar
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {approvedReviews.length > 0 && (
            <div>
              <h2 className="text-2xl font-semibold mb-4 text-green-500">✅ Reseñas Aprobadas</h2>
              <div className="space-y-4">
                {approvedReviews.map((review) => (
                  <Card key={review.id} className="p-6 border-green-500/30">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="font-semibold text-lg">{review.name}</h3>
                        <p className="text-sm text-muted-foreground">{review.email}</p>
                      </div>
                      <div className="flex gap-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-5 h-5 ${
                              i < (review.rating || 0) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-foreground mb-4">{review.review}</p>
                    <p className="text-xs text-muted-foreground mb-4">
                      Enviado el {new Date(review.createdAt!).toLocaleDateString("es-ES")}
                    </p>
                    <Button
                      onClick={() => approveMutation.mutate({ id: review.id, approved: false })}
                      disabled={approveMutation.isPending}
                      variant="outline"
                      size="sm"
                      data-testid={`button-ocultar-${review.id}`}
                    >
                      <X className="w-4 h-4 mr-2" />
                      Ocultar
                    </Button>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {tokensUnused.length > 0 && (
            <div>
              <h2 className="text-2xl font-semibold mb-4 text-blue-500">📧 Enlaces Enviados (Sin Completar)</h2>
              <div className="space-y-2">
                {tokensUnused.map((review) => (
                  <Card key={review.id} className="p-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-medium">{review.email}</p>
                        <p className="text-xs text-muted-foreground">
                          Enviado el {new Date(review.createdAt!).toLocaleDateString("es-ES")}
                        </p>
                      </div>
                      <span className="text-xs bg-blue-500/20 text-blue-500 px-3 py-1 rounded-full">
                        Pendiente de completar
                      </span>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
