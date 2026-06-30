import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Loader2, ArrowLeft, Send, Copy, Check, MessageSquare } from "lucide-react";
import { Link } from "wouter";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const sendReviewSchema = z.object({
  password: z.string().min(1, "Contraseña requerida"),
  clientName: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  email: z.string().email("Email inválido"),
});

type SendReviewForm = z.infer<typeof sendReviewSchema>;

export default function AdminSendReview() {
  const [isSending, setIsSending] = useState(false);
  const [showManualDialog, setShowManualDialog] = useState(false);
  const [manualLinkData, setManualLinkData] = useState<{
    url: string;
    clientName: string;
    email: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const form = useForm<SendReviewForm>({
    resolver: zodResolver(sendReviewSchema),
    defaultValues: {
      password: "",
      clientName: "",
      email: "",
    },
  });

  const onSubmit = async (data: SendReviewForm, sendEmail: boolean = true) => {
    setIsSending(true);

    try {
      const response = await fetch("/api/reviews/create-token", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${data.password}`,
        },
        body: JSON.stringify({
          clientName: data.clientName,
          email: data.email,
        }),
      });

      const result = await response.json();

      if (response.ok) {
        if (sendEmail && result.emailSent) {
          toast({
            title: "✅ Email Enviado",
            description: `Se ha enviado el formulario de reseña a ${data.email}`,
          });
          form.reset();
        } else {
          // Explicit WhatsApp request or SendGrid failed, show manual link dialog
          setManualLinkData({
            url: result.reviewUrl,
            clientName: result.clientName,
            email: result.email,
          });
          setShowManualDialog(true);
          if (sendEmail) form.reset();
        }
      } else {
        toast({
          title: "❌ Error",
          description: result.message || "Error al generar el enlace",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "❌ Error",
        description: "Error de conexión al servidor",
        variant: "destructive",
      });
    } finally {
      setIsSending(false);
    }
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      toast({
        title: "✅ Copiado",
        description: "Enlace copiado al portapapeles",
      });
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      toast({
        title: "❌ Error",
        description: "No se pudo copiar al portapapeles",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-2xl mx-auto py-8">
        <Link href="/admin/resenas">
          <Button variant="outline" className="mb-6" data-testid="button-back">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Volver al Panel
          </Button>
        </Link>

        <Card className="p-8">
          <h1 className="text-3xl font-bold mb-2">📧 Enviar Encuesta de Reseña</h1>
          <p className="text-muted-foreground mb-8">
            Genera un enlace de reseña para enviar por email o WhatsApp.
          </p>

          <form onSubmit={form.handleSubmit((data) => onSubmit(data, true))} className="space-y-6">
            <div>
              <Label htmlFor="password">Contraseña de Administrador</Label>
              <Input
                id="password"
                type="password"
                {...form.register("password")}
                placeholder="Ingresa tu contraseña"
                data-testid="input-admin-password"
              />
              {form.formState.errors.password && (
                <p className="text-sm text-destructive mt-1">
                  {form.formState.errors.password.message}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="clientName">Nombre del Cliente</Label>
              <Input
                id="clientName"
                {...form.register("clientName")}
                placeholder="Ej: Juan Pérez"
                data-testid="input-client-name"
              />
              {form.formState.errors.clientName && (
                <p className="text-sm text-destructive mt-1">
                  {form.formState.errors.clientName.message}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="email">Email del Cliente (necesario para el registro)</Label>
              <Input
                id="email"
                type="email"
                {...form.register("email")}
                placeholder="cliente@example.com"
                data-testid="input-client-email"
              />
              {form.formState.errors.email && (
                <p className="text-sm text-destructive mt-1">
                  {form.formState.errors.email.message}
                </p>
              )}
            </div>

            <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
              <h3 className="font-semibold text-blue-400 mb-2">ℹ️ Información</h3>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• El cliente recibirá un enlace único de un solo uso</li>
                <li>• La reseña aparecerá pendiente de aprobación en el panel</li>
              </ul>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Button
                type="submit"
                className="w-full"
                disabled={isSending}
                data-testid="button-send-email"
              >
                {isSending ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4" />
                    Enviar por Email
                  </>
                )}
              </Button>
              <Button
                type="button"
                variant="secondary"
                className="w-full bg-green-600 hover:bg-green-700 text-white"
                disabled={isSending}
                onClick={form.handleSubmit((data) => onSubmit(data, false))}
                data-testid="button-generate-whatsapp"
              >
                {isSending ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    <MessageSquare className="mr-2 h-4 w-4" />
                    Enviar por WhatsApp
                  </>
                )}
              </Button>
            </div>
          </form>
        </Card>
      </div>

      <Dialog open={showManualDialog} onOpenChange={setShowManualDialog}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>🔗 Enlace de Reseña Generado</DialogTitle>
            <DialogDescription>
              Copia el enlace o usa el botón directo para WhatsApp:
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 mt-4">
            <div>
              <Label className="text-sm font-medium mb-2 block">Enlace directo:</Label>
              <div className="flex gap-2">
                <Input
                  value={manualLinkData?.url || ""}
                  readOnly
                  className="font-mono text-sm"
                  data-testid="input-review-link"
                />
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={() => copyToClipboard(manualLinkData?.url || "")}
                  data-testid="button-copy-link"
                >
                  {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                </Button>
              </div>
            </div>

            <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
              <h4 className="font-semibold text-blue-400 mb-2">💬 Mensaje para WhatsApp:</h4>
              <div className="bg-background rounded p-3 text-sm space-y-2">
                <p>¡Hola {manualLinkData?.clientName}! 👋</p>
                <p>Esperamos que tu sesión de asesoría cripto haya sido útil.</p>
                <p>Nos encantaría conocer tu opinión para seguir mejorando nuestro servicio. Solo te tomará 2 minutos:</p>
                <p className="font-mono text-xs break-all text-blue-400">{manualLinkData?.url}</p>
                <p>¡Gracias por confiar en Cripto Fácil! ⭐</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    const message = `¡Hola ${manualLinkData?.clientName}! 👋\n\nEsperamos que tu sesión de asesoría cripto haya sido útil.\n\nNos encantaría conocer tu opinión para seguir mejorando nuestro servicio. Solo te tomará 2 minutos:\n\n${manualLinkData?.url}\n\n¡Gracias por confiar en Cripto Fácil! ⭐`;
                    copyToClipboard(message);
                  }}
                  data-testid="button-copy-message"
                >
                  <Copy className="mr-2 h-4 w-4" />
                  Copiar Texto
                </Button>
                <Button
                  type="button"
                  className="bg-green-600 hover:bg-green-700 text-white"
                  size="sm"
                  onClick={() => {
                    const message = encodeURIComponent(`¡Hola ${manualLinkData?.clientName}! 👋\n\nEsperamos que tu sesión de asesoría cripto haya sido útil.\n\nNos encantaría conocer tu opinión para seguir mejorando nuestro servicio. Solo te tomará 2 minutos:\n\n${manualLinkData?.url}\n\n¡Gracias por confiar en Cripto Fácil! ⭐`);
                    window.open(`https://wa.me/?text=${message}`, '_blank');
                  }}
                  data-testid="button-open-whatsapp"
                >
                  <MessageSquare className="mr-2 h-4 w-4" />
                  Abrir WhatsApp
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
