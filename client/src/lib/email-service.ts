// Email service utilities for frontend
export const emailTemplates = {
  getContactConfirmation: (name: string) => ({
    subject: '✅ Hemos recibido tu consulta - Cripto Fácil',
    html: `
      <h2>¡Hola ${name}!</h2>
      <p>Hemos recibido tu consulta y te responderemos en las próximas 24 horas.</p>
      <p>Mientras tanto, puedes:</p>
      <ul>
        <li>📅 <a href="https://calendly.com/criptofacil">Reservar una sesión directamente</a></li>
        <li>💬 <a href="https://wa.me/34000000000">Contactarnos por WhatsApp</a></li>
        <li>📱 <a href="https://t.me/criptofacil">Unirte a nuestro Telegram</a></li>
      </ul>
      <p>¡Gracias por confiar en Cripto Fácil!</p>
    `
  }),

  getAdminNotification: (contact: { name: string; email: string; message: string }) => ({
    subject: '🚀 Nueva consulta desde Cripto Fácil',
    html: `
      <h2>Nueva consulta recibida</h2>
      <p><strong>Nombre:</strong> ${contact.name}</p>
      <p><strong>Email:</strong> ${contact.email}</p>
      <p><strong>Mensaje:</strong></p>
      <p>${contact.message}</p>
      <hr>
      <p><small>Enviado desde: Cripto Fácil</small></p>
    `
  })
};

export const validateEmailConfig = () => {
  return {
    hasEmailUser: !!process.env.EMAIL_USER,
    hasEmailPass: !!process.env.EMAIL_PASS,
    adminEmail: process.env.ADMIN_EMAIL || 'asesoriacriptofacil@gmail.com'
  };
};
