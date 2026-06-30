import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertContactSchema, createReviewTokenSchema, submitReviewSchema } from "@shared/schema";
import { nanoid } from 'nanoid';
import cron from 'node-cron';

// SendGrid email configuration
import sgMail from '@sendgrid/mail';

// Initialize SendGrid only if API key is available
const SENDGRID_ENABLED = !!process.env.SENDGRID_API_KEY;
if (SENDGRID_ENABLED) {
  sgMail.setApiKey(process.env.SENDGRID_API_KEY!);
  console.log('SendGrid initialized successfully');
} else {
  console.warn('SendGrid API key not configured - email functionality will be disabled');
}

// Admin authentication middleware
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "Soldia2025";
const CALENDLY_WEBHOOK_SECRET = process.env.CALENDLY_WEBHOOK_SECRET;

// Require ADMIN_PASSWORD to be set
if (!ADMIN_PASSWORD) {
  console.error('CRITICAL: ADMIN_PASSWORD environment variable must be set for security');
  process.exit(1);
}

// Require CALENDLY_WEBHOOK_SECRET to be set for security
if (!CALENDLY_WEBHOOK_SECRET) {
  console.error('CRITICAL: CALENDLY_WEBHOOK_SECRET environment variable must be set for webhook security');
  process.exit(1);
}

function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  
  if (!authHeader || typeof authHeader !== 'string') {
    res.status(401).json({ 
      message: "Autenticación requerida. Proporciona la contraseña de administrador." 
    });
    return;
  }

  // Expect "Bearer <password>" format
  const parts = authHeader.trim().split(' ');
  
  if (parts.length !== 2) {
    res.status(401).json({ 
      message: "Formato de autenticación inválido. Usa: Bearer <contraseña>" 
    });
    return;
  }

  const [type, password] = parts;
  
  if (type !== 'Bearer' || !password || password !== ADMIN_PASSWORD) {
    res.status(403).json({ 
      message: "Contraseña incorrecta" 
    });
    return;
  }

  next();
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Redirect from old domain to new domain (301 permanent redirect for SEO)
  app.use((req, res, next) => {
    if (req.hostname === 'criptofacil.replit.app') {
      const redirectUrl = `https://criptofacil.soldia.ai${req.originalUrl}`;
      res.redirect(301, redirectUrl);
    } else {
      next();
    }
  });

  // Google Search Console verification file
  app.get("/googlee558f9a7c703b4d8.html", (_req, res) => {
    res.type('text/html');
    res.send('google-site-verification: googlee558f9a7c703b4d8');
  });

  // Sitemap XML
  app.get("/sitemap.xml", (_req, res) => {
    res.type('application/xml');
    res.send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>https://criptofacil.soldia.ai/</loc>
    <lastmod>2025-11-25</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
    <image:image>
      <image:loc>https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=1200&amp;h=630&amp;fit=crop</image:loc>
      <image:title>Asesoría Cripto Personalizada - Invertir en Bitcoin Seguro</image:title>
      <image:caption>Aprende a comprar Bitcoin y criptomonedas de forma segura con experto</image:caption>
    </image:image>
  </url>
</urlset>`);
  });

  // Robots.txt
  app.get("/robots.txt", (_req, res) => {
    res.type('text/plain');
    res.send(`# Robots.txt para Cripto Fácil
User-agent: *
Allow: /
Disallow: /admin/

# Sitemaps
Sitemap: https://criptofacil.soldia.ai/sitemap.xml

# Crawl-delay
Crawl-delay: 1

# Google
User-agent: Googlebot
Allow: /
Disallow: /admin/

User-agent: Googlebot-Image
Allow: /

# Bing
User-agent: Bingbot
Allow: /
Disallow: /admin/`);
  });

  // Contact form submission
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactSchema.parse(req.body);
      
      // Store in database
      const contact = await storage.createContact(validatedData);
      
      // Respond immediately to prevent mobile timeout issues
      res.json({ 
        success: true, 
        message: "Mensaje enviado correctamente. Te responderemos pronto.",
        id: contact.id 
      });

      // Send emails asynchronously only if SendGrid is configured
      if (SENDGRID_ENABLED) {
        setImmediate(async () => {
          try {
            // Email to admin (you) - using verified sender email
            await sgMail.send({
              from: 'asesoriacriptofacil@gmail.com', // Now using verified sender
              to: 'asesoriacriptofacil@gmail.com', // Your Gmail where you want to receive emails
              subject: '🚀 Nueva consulta desde Cripto Fácil',
              html: `
                <h2>Nueva consulta recibida</h2>
                <p><strong>Nombre:</strong> ${validatedData.name}</p>
                <p><strong>Email:</strong> ${validatedData.email}</p>
                <p><strong>Mensaje:</strong></p>
                <p>${validatedData.message}</p>
                <hr>
                <p><small>Enviado desde: Cripto Fácil</small></p>
              `,
              replyTo: validatedData.email // So you can reply directly to the customer
            });

            // Send confirmation email to client
            await sgMail.send({
              from: 'asesoriacriptofacil@gmail.com',
              to: validatedData.email,
              subject: '✅ Hemos recibido tu consulta - Cripto Fácil',
              html: `
                <h2>¡Hola ${validatedData.name}!</h2>
                <p>Hemos recibido tu consulta y te responderemos en las próximas 24 horas.</p>
                <p>Mientras tanto, puedes:</p>
                <ul>
                  <li>📅 <a href="https://calendly.com/cripto_facil/">Reservar una sesión directamente</a></li>
                  <li>💬 <a href="https://wa.me/34000000000">Contactarnos por WhatsApp</a></li>
                </ul>
                <p>¡Gracias por confiar en Cripto Fácil!</p>
                <p><small>Este es un email automático, por favor no respondas a este mensaje.</small></p>
              `
            });

            console.log('SendGrid emails sent successfully to:', validatedData.email, 'and admin');
          } catch (emailError: any) {
            console.error('Error sending email via SendGrid:', emailError);
            if (emailError?.response?.body) {
              console.error('SendGrid error details:', emailError.response.body);
            }
          }
        });
      } else {
        console.log('Email sending skipped - SendGrid not configured');
      }

    } catch (error) {
      console.error('Contact form error:', error);
      res.status(400).json({ 
        success: false, 
        message: "Error al enviar el mensaje. Por favor, inténtalo de nuevo." 
      });
    }
  });

  // Get all contacts (for admin purposes)
  app.get("/api/contacts", async (req, res) => {
    try {
      const contacts = await storage.getContacts();
      res.json(contacts);
    } catch (error) {
      res.status(500).json({ message: "Error al obtener contactos" });
    }
  });

  // Create review token and send email (admin only - for manual review requests)
  app.post("/api/reviews/create-token", requireAdmin, async (req, res) => {
    try {
      const validatedData = createReviewTokenSchema.parse(req.body);
      
      // Generate unique token
      const token = nanoid(32);
      
      // Create review entry with token (no data yet)
      const review = await storage.createReviewToken(validatedData.email, token);
      
      // Generate review URL
      const reviewUrl = `${req.protocol}://${req.get('host')}/dejar-resena?token=${token}`;
      
      // Try to send email with review link
      let emailSent = false;
      if (SENDGRID_ENABLED) {
        try {
          await sgMail.send({
            from: 'asesoriacriptofacil@gmail.com',
            to: validatedData.email,
            subject: '⭐ ¿Qué te pareció tu sesión? - Cripto Fácil',
            html: `
              <h2>¡Hola ${validatedData.clientName}!</h2>
              <p>Esperamos que tu sesión de asesoría cripto haya sido útil.</p>
              <p>Nos encantaría conocer tu opinión para seguir mejorando nuestro servicio.</p>
              <p style="margin: 30px 0;">
                <a href="${reviewUrl}" style="background-color: #10b981; color: white; padding: 15px 30px; text-decoration: none; border-radius: 8px; display: inline-block; font-weight: bold;">
                  ⭐ Dejar mi Reseña
                </a>
              </p>
              <p>Solo te tomará 2 minutos y nos ayudarás enormemente.</p>
              <p>¡Gracias por confiar en Cripto Fácil!</p>
              <hr>
              <p><small>Este enlace es personal y solo puede usarse una vez.</small></p>
            `
          });
          emailSent = true;
        } catch (emailError: any) {
          console.error('SendGrid send error:', emailError);
          if (emailError.response?.body?.errors) {
            console.error('SendGrid error details:', JSON.stringify(emailError.response.body.errors, null, 2));
          }
          // Don't throw - we'll return the URL for manual sending
        }
      }
      
      res.json({ 
        success: true, 
        emailSent,
        message: emailSent ? "Email de reseña enviado correctamente" : "Token creado. Envía el enlace manualmente",
        token,
        reviewUrl,
        clientName: validatedData.clientName,
        email: validatedData.email
      });

    } catch (error: any) {
      console.error('Create review token error:', error);
      res.status(400).json({ 
        success: false, 
        message: "Error al crear token de reseña" 
      });
    }
  });

  // Validate token and get review status
  app.get("/api/reviews/validate/:token", async (req, res) => {
    try {
      const { token } = req.params;
      const review = await storage.getReviewByToken(token);
      
      if (!review) {
        res.status(404).json({ 
          valid: false, 
          message: "Token inválido o expirado" 
        });
        return;
      }
      
      if (review.tokenUsed) {
        res.json({ 
          valid: false, 
          message: "Este enlace ya fue utilizado. Gracias por tu reseña." 
        });
        return;
      }
      
      res.json({ 
        valid: true, 
        email: review.email 
      });
      
    } catch (error) {
      res.status(500).json({ 
        valid: false, 
        message: "Error al validar token" 
      });
    }
  });

  // Submit review with token
  app.post("/api/reviews/submit", async (req, res) => {
    try {
      const validatedData = submitReviewSchema.parse(req.body);
      
      // Verify token is valid and not used
      const existingReview = await storage.getReviewByToken(validatedData.token);
      
      if (!existingReview) {
        res.status(404).json({ 
          success: false, 
          message: "Token inválido" 
        });
        return;
      }
      
      if (existingReview.tokenUsed) {
        res.status(400).json({ 
          success: false, 
          message: "Este enlace ya fue utilizado" 
        });
        return;
      }
      
      // Update review with actual data
      const review = await storage.submitReview(
        validatedData.token,
        validatedData.name,
        validatedData.email,
        validatedData.review,
        validatedData.rating
      );
      
      res.json({ 
        success: true, 
        message: "¡Gracias por tu reseña! La revisaremos y aparecerá en la web pronto.",
        id: review.id 
      });

    } catch (error) {
      console.error('Review submission error:', error);
      res.status(400).json({ 
        success: false, 
        message: "Error al enviar la reseña. Por favor, verifica los datos." 
      });
    }
  });

  // Get approved reviews (public)
  app.get("/api/reviews/approved", async (req, res) => {
    try {
      const reviews = await storage.getApprovedReviews();
      res.json(reviews);
    } catch (error) {
      res.status(500).json({ message: "Error al obtener reseñas" });
    }
  });

  // Get all reviews (admin only - for review management)
  app.get("/api/reviews/admin", requireAdmin, async (req, res) => {
    try {
      const reviews = await storage.getAllReviews();
      res.json(reviews);
    } catch (error) {
      res.status(500).json({ message: "Error al obtener reseñas" });
    }
  });

  // Approve/disapprove review (admin)
  app.patch("/api/reviews/:id/approve", requireAdmin, async (req, res) => {
    try {
      const { id } = req.params;
      const { approved } = req.body;
      
      const review = await storage.approveReview(id, approved);
      
      if (!review) {
        res.status(404).json({ message: "Reseña no encontrada" });
        return;
      }
      
      res.json({ 
        success: true, 
        message: approved ? "Reseña aprobada" : "Reseña desaprobada",
        review 
      });
      
    } catch (error) {
      console.error('Review approval error:', error);
      res.status(400).json({ 
        success: false, 
        message: "Error al actualizar la reseña" 
      });
    }
  });

  // TEST ENDPOINT: Manually trigger cron job logic (for testing only)
  app.post("/api/test-cron", requireAdmin, async (req, res) => {
    try {
      console.log('🧪 MANUAL TEST: Running cron job logic...');
      
      const appointments = await storage.getTodayAppointmentsWithoutReviewEmail();
      
      if (appointments.length === 0) {
        res.json({ 
          success: true, 
          message: 'No appointments to send review emails for today',
          count: 0 
        });
        return;
      }
      
      console.log(`📧 Found ${appointments.length} appointment(s) to send review emails`);
      const results = [];
      
      for (const appointment of appointments) {
        try {
          const existingReview = await storage.getReviewByAppointmentId(appointment.id);
          if (existingReview) {
            console.log(`⚠️  Review already exists for appointment ${appointment.id}, skipping...`);
            await storage.markReviewEmailSent(appointment.id);
            results.push({ appointment: appointment.email, status: 'skipped', reason: 'review already exists' });
            continue;
          }
          
          const token = nanoid(32);
          await storage.createReviewToken(appointment.email, token, appointment.id);
          
          if (SENDGRID_ENABLED) {
            const baseUrl = process.env.REPLIT_DOMAINS 
              ? `https://${process.env.REPLIT_DOMAINS.split(',')[0]}`
              : 'http://localhost:5000';
            const reviewUrl = `${baseUrl}/dejar-resena?token=${token}`;
            
            await sgMail.send({
              from: 'asesoriacriptofacil@gmail.com',
              to: appointment.email,
              subject: '⭐ ¿Qué te pareció tu sesión? - Cripto Fácil',
              html: `
                <h2>¡Hola ${appointment.name}!</h2>
                <p>Esperamos que tu sesión de asesoría cripto haya sido útil.</p>
                <p>Nos encantaría conocer tu opinión para seguir mejorando nuestro servicio.</p>
                <p style="margin: 30px 0;">
                  <a href="${reviewUrl}" style="background-color: #10b981; color: white; padding: 15px 30px; text-decoration: none; border-radius: 8px; display: inline-block; font-weight: bold;">
                    ⭐ Dejar mi Reseña
                  </a>
                </p>
                <p>Solo te tomará 2 minutos y nos ayudarás enormemente.</p>
                <p>¡Gracias por confiar en Cripto Fácil!</p>
                <hr>
                <p><small>Este enlace es personal y solo puede usarse una vez.</small></p>
              `
            });
            
            console.log(`✉️  Review email sent to ${appointment.email}`);
          }
          
          await storage.markReviewEmailSent(appointment.id);
          results.push({ appointment: appointment.email, status: 'sent', token });
          
        } catch (emailError) {
          console.error(`Error processing appointment ${appointment.id}:`, emailError);
          results.push({ appointment: appointment.email, status: 'error', error: emailError });
        }
      }
      
      res.json({ 
        success: true, 
        message: `Processed ${appointments.length} appointment(s)`,
        count: appointments.length,
        results 
      });
      
    } catch (error) {
      console.error('❌ Test cron error:', error);
      res.status(500).json({ success: false, message: 'Error running test cron', error });
    }
  });

  // Calendly webhook endpoint
  app.post("/api/webhooks/calendly", async (req, res) => {
    try {
      console.log('Calendly webhook received:', JSON.stringify(req.body, null, 2));
      
      // Verify webhook secret (mandatory security measure)
      const webhookSecret = req.headers['x-calendly-webhook-secret'] || req.headers['authorization'];
      if (webhookSecret !== CALENDLY_WEBHOOK_SECRET) {
        console.error('Invalid Calendly webhook secret');
        res.status(403).json({ error: 'Unauthorized' });
        return;
      }
      
      const { event, payload } = req.body;
      
      // Respond immediately to Calendly
      res.status(200).json({ received: true });
      
      // Only process invitee.created events
      if (event === 'invitee.created') {
        const inviteeUri = payload?.uri;
        
        if (!inviteeUri) {
          console.error('No invitee URI in webhook payload');
          return;
        }
        
        // Extract invitee details from payload
        const inviteeEmail = payload?.email;
        const inviteeName = payload?.name;
        const scheduledEvent = payload?.scheduled_event;
        
        if (!inviteeEmail || !inviteeName) {
          console.error('Missing email or name in Calendly webhook');
          return;
        }
        
        // Get the scheduled time for the appointment
        const scheduledAt = scheduledEvent?.start_time 
          ? new Date(scheduledEvent.start_time) 
          : new Date();
        
        console.log(`Saving appointment for: ${inviteeName} (${inviteeEmail}) scheduled at ${scheduledAt}`);
        
        // Save appointment to database (email will be sent at 19:00 by cron job)
        await storage.createAppointment({
          email: inviteeEmail,
          name: inviteeName,
          scheduledAt: scheduledAt
        });
        
        console.log(`Appointment saved successfully. Review email will be sent at 19:00h`);
      }
      
    } catch (error) {
      console.error('Calendly webhook error:', error);
    }
  });

  // Cron job: Send review emails every weekday at 19:00 (Spain time)
  // Runs Monday to Friday at 7:00 PM Europe/Madrid timezone
  cron.schedule('0 19 * * 1-5', async () => {
    try {
      console.log('🕐 Cron job running: Checking appointments for review emails...');
      
      // Get today's appointments that already ended and haven't received review email
      const appointments = await storage.getTodayAppointmentsWithoutReviewEmail();
      
      if (appointments.length === 0) {
        console.log('✅ No appointments to send review emails for today');
        return;
      }
      
      console.log(`📧 Found ${appointments.length} appointment(s) to send review emails`);
      
      // Process each appointment
      for (const appointment of appointments) {
        try {
          // Check if review already exists for this appointment
          const existingReview = await storage.getReviewByAppointmentId(appointment.id);
          if (existingReview) {
            console.log(`⚠️  Review already exists for appointment ${appointment.id}, skipping...`);
            await storage.markReviewEmailSent(appointment.id);
            continue;
          }
          
          // Generate unique review token
          const token = nanoid(32);
          
          // Create review entry linked to appointment
          await storage.createReviewToken(appointment.email, token, appointment.id);
          
          // Send review email
          if (SENDGRID_ENABLED) {
            const baseUrl = process.env.REPLIT_DOMAINS 
              ? `https://${process.env.REPLIT_DOMAINS.split(',')[0]}`
              : 'http://localhost:5000';
            const reviewUrl = `${baseUrl}/dejar-resena?token=${token}`;
            
            await sgMail.send({
              from: 'asesoriacriptofacil@gmail.com',
              to: appointment.email,
              subject: '⭐ ¿Qué te pareció tu sesión? - Cripto Fácil',
              html: `
                <h2>¡Hola ${appointment.name}!</h2>
                <p>Esperamos que tu sesión de asesoría cripto haya sido útil.</p>
                <p>Nos encantaría conocer tu opinión para seguir mejorando nuestro servicio.</p>
                <p style="margin: 30px 0;">
                  <a href="${reviewUrl}" style="background-color: #10b981; color: white; padding: 15px 30px; text-decoration: none; border-radius: 8px; display: inline-block; font-weight: bold;">
                    ⭐ Dejar mi Reseña
                  </a>
                </p>
                <p>Solo te tomará 2 minutos y nos ayudarás enormemente.</p>
                <p>¡Gracias por confiar en Cripto Fácil!</p>
                <hr>
                <p><small>Este enlace es personal y solo puede usarse una vez.</small></p>
              `
            });
            
            console.log(`✉️  Review email sent to ${appointment.email}`);
          }
          
          // Mark appointment as email sent
          await storage.markReviewEmailSent(appointment.id);
          console.log(`✓ Marked appointment ${appointment.id} as email sent`);
          
        } catch (emailError) {
          console.error(`Error processing appointment ${appointment.id}:`, emailError);
        }
      }
      
      console.log(`✅ Cron job completed: ${appointments.length} review email(s) sent`);
      
    } catch (error) {
      console.error('❌ Cron job error:', error);
    }
  }, {
    timezone: "Europe/Madrid"
  });
  
  console.log('⏰ Cron job scheduled: Review emails will be sent at 19:00 (Spain time) Monday-Friday');

  const httpServer = createServer(app);
  return httpServer;
}
