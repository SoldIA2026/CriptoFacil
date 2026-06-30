import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { insertContactSchema, type InsertContact } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Send, Loader2 } from "lucide-react";

export default function ContactForm() {
  const { toast } = useToast();
  
  const form = useForm<InsertContact>({
    resolver: zodResolver(insertContactSchema),
    defaultValues: {
      name: "",
      email: "",
      message: ""
    }
  });

  const contactMutation = useMutation({
    mutationFn: async (data: InsertContact) => {
      // Create a timeout promise for mobile optimization
      const timeoutPromise = new Promise((_, reject) => {
        setTimeout(() => reject(new Error('Timeout')), 15000); // 15 second timeout
      });
      
      const requestPromise = apiRequest("POST", "/api/contact", data).then(res => res.json());
      
      try {
        return await Promise.race([requestPromise, timeoutPromise]);
      } catch (error) {
        console.error('Contact form error:', error);
        throw error;
      }
    },
    onSuccess: () => {
      toast({
        title: "¡Mensaje enviado!",
        description: "Hemos recibido tu consulta. Te responderemos en las próximas 24 horas.",
        duration: 8000, // Show longer on mobile
      });
      form.reset();
    },
    onError: (error) => {
      console.error('Contact mutation error:', error);
      
      // Different messages based on error type
      let description = "No se pudo enviar el mensaje. Por favor, inténtalo de nuevo.";
      
      if (error.message === 'Timeout') {
        description = "La conexión tardó demasiado. Tu mensaje podría haberse enviado. Si no recibes confirmación, contáctanos por WhatsApp.";
      }
      
      toast({
        title: "Error al enviar",
        description,
        variant: "destructive",
        duration: 10000, // Show longer for errors
      });
    }
  });

  const onSubmit = (data: InsertContact) => {
    contactMutation.mutate(data);
  };

  return (
    <section id="contacto" className="py-4 scroll-mt-24">
      <Card className="bg-card p-8 border-border shadow-xl">
      <h3 className="text-2xl font-semibold mb-6">Envíanos un mensaje</h3>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <Label htmlFor="name" className="block text-sm font-medium mb-2">Nombre completo</Label>
          <Input
            {...form.register("name")}
            id="name"
            type="text"
            placeholder="Tu nombre"
            className="w-full bg-input border-border focus:ring-2 focus:ring-primary focus:border-transparent"
            data-testid="input-name"
          />
          {form.formState.errors.name && (
            <p className="text-sm text-destructive mt-1">{form.formState.errors.name.message}</p>
          )}
        </div>
        
        <div>
          <Label htmlFor="email" className="block text-sm font-medium mb-2">Email</Label>
          <Input
            {...form.register("email")}
            id="email"
            type="email"
            placeholder="tu@email.com"
            className="w-full bg-input border-border focus:ring-2 focus:ring-primary focus:border-transparent"
            data-testid="input-email"
          />
          {form.formState.errors.email && (
            <p className="text-sm text-destructive mt-1">{form.formState.errors.email.message}</p>
          )}
        </div>
        
        <div>
          <Label htmlFor="message" className="block text-sm font-medium mb-2">Mensaje</Label>
          <Textarea
            {...form.register("message")}
            id="message"
            rows={4}
            placeholder="¿En qué podemos ayudarte?"
            className="w-full bg-input border-border focus:ring-2 focus:ring-primary focus:border-transparent"
            data-testid="textarea-message"
          />
          {form.formState.errors.message && (
            <p className="text-sm text-destructive mt-1">{form.formState.errors.message.message}</p>
          )}
        </div>
        
        <div className="flex items-center space-x-2 mb-4">
          <input 
            type="checkbox" 
            id="privacy" 
            required 
            className="h-4 w-4 text-primary bg-background border-border rounded focus:ring-2 focus:ring-primary"
            data-testid="checkbox-privacy"
          />
          <label htmlFor="privacy" className="text-xs text-muted-foreground">
            Acepto la{" "}
            <a 
              href="/politica-privacidad" 
              target="_blank" 
              className="text-primary hover:underline"
            >
              Política de Privacidad
            </a>
            *
          </label>
        </div>
        <Button 
          type="submit" 
          className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
          disabled={contactMutation.isPending}
          data-testid="button-submit-contact"
        >
          {contactMutation.isPending ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Send className="mr-2 h-4 w-4" />
          )}
          Enviar Mensaje
        </Button>
      </form>
    </Card>
    </section>
  );
}
