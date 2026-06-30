export default function Privacy() {
  return (
    <div className="min-h-screen bg-background text-foreground py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-2">Política de Privacidad y Protección de Datos</h1>
        <p className="text-sm text-muted-foreground mb-8">Última actualización: Octubre 2025</p>
        
        <div className="space-y-6 text-sm leading-relaxed">
          <section>
            <h2 className="text-2xl font-semibold mb-3">1. Responsable del Tratamiento</h2>
            <p>De conformidad con el Reglamento General de Protección de Datos (RGPD) y la Ley Orgánica 3/2018, de Protección de Datos Personales y garantía de los derechos digitales (LOPDGDD), se informa:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li><strong>Responsable:</strong> SoldIA - Soluciones Digitales (Autónomo)</li>
              <li><strong>Servicio:</strong> Cripto Fácil (asesoría en criptomonedas)</li>
              <li><strong>Email de contacto:</strong> <a href="mailto:info@soldia.ai" className="text-primary hover:underline">info@soldia.ai</a> / <a href="mailto:asesoriacriptofacil@gmail.com" className="text-primary hover:underline">asesoriacriptofacil@gmail.com</a></li>
            </ul>
            <p className="mt-2 text-xs text-muted-foreground">
              Cripto Fácil es un servicio de SoldIA - Soluciones Digitales proporcionado a través de criptofacil.soldia.ai
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">2. Finalidad del Tratamiento</h2>
            <p>Los datos personales facilitados a través del formulario de contacto o durante la prestación del servicio serán tratados con las siguientes finalidades:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Gestionar y responder a consultas recibidas</li>
              <li>Gestionar la reserva y prestación de sesiones de asesoría</li>
              <li>Enviar información necesaria sobre sesiones (instrucciones, recordatorios, seguimiento)</li>
              <li>Elaborar propuestas personalizadas de servicios</li>
              <li>Dar cumplimiento a obligaciones legales (facturación y obligaciones fiscales)</li>
              <li>Enviar información sobre servicios relacionados (solo si lo autorizas expresamente)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">3. Legitimación</h2>
            <p>La base legal para el tratamiento de tus datos es:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li><strong>Consentimiento expreso:</strong> otorgado mediante la aceptación de esta política al marcar la casilla del formulario (Art. 6.1.a RGPD)</li>
              <li><strong>Ejecución de contrato:</strong> cuando reservas y pagas una sesión</li>
              <li><strong>Cumplimiento legal:</strong> obligaciones fiscales y contables</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">4. Destinatarios de los Datos</h2>
            <p>Tus datos personales serán tratados únicamente por SoldIA y sus colaboradores autorizados. Los datos podrán ser compartidos con:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li><strong>Calendly</strong> (gestión de reservas, USA – Cláusulas Contractuales Tipo UE)</li>
              <li><strong>Stripe</strong> (pagos online, USA – Cláusulas Contractuales Tipo UE)</li>
              <li><strong>Google Meet</strong> (videoconferencias, UE/USA – Cláusulas Contractuales Tipo UE)</li>
              <li><strong>SendGrid</strong> (envío de emails, USA – Cláusulas Contractuales Tipo UE)</li>
              <li><strong>Gmail</strong> (correo electrónico)</li>
              <li>Proveedores de servicios tecnológicos necesarios para el hosting y gestión del sitio web</li>
              <li>Agentes de IA utilizados para la elaboración de propuestas (con garantías de seguridad)</li>
            </ul>
            <p className="mt-2">No se cederán datos a terceros salvo obligación legal o consentimiento expreso.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">5. Plazo de Conservación</h2>
            <p>Los datos personales se conservarán:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Durante el tiempo necesario para gestionar tu solicitud</li>
              <li>Posteriormente, hasta que solicites su supresión o retires tu consentimiento</li>
              <li>En caso de relación comercial, durante 6 años desde la última interacción (plazo legal de conservación de documentación comercial)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">6. Derechos del Usuario</h2>
            <p>Tienes derecho a:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li><strong>Acceso:</strong> Conocer qué datos tratamos sobre ti</li>
              <li><strong>Rectificación:</strong> Solicitar corrección de datos inexactos</li>
              <li><strong>Supresión:</strong> Solicitar eliminación de tus datos</li>
              <li><strong>Limitación:</strong> Limitar el tratamiento de tus datos</li>
              <li><strong>Portabilidad:</strong> Recibir tus datos en formato estructurado</li>
              <li><strong>Oposición:</strong> Oponerte al tratamiento de tus datos</li>
              <li><strong>Retirada del consentimiento:</strong> Retirar el consentimiento en cualquier momento</li>
            </ul>
            <p className="mt-3">
              Para ejercer estos derechos, contacta en: <a href="mailto:info@soldia.ai" className="text-primary hover:underline">info@soldia.ai</a>
            </p>
            <p className="mt-3">
              Tienes derecho a presentar una reclamación ante la <strong>Agencia Española de Protección de Datos (AEPD)</strong> en <a href="https://www.aepd.es" target="_blank" className="text-primary hover:underline">www.aepd.es</a> si consideras que el tratamiento no se ajusta a la normativa vigente.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">7. Medidas de Seguridad</h2>
            <p>SoldIA ha implementado las medidas técnicas y organizativas necesarias para garantizar la seguridad de tus datos personales:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Cifrado SSL/TLS en todas las comunicaciones web</li>
              <li>Base de datos PostgreSQL con cifrado y acceso restringido</li>
              <li>Copias de seguridad automáticas de los datos</li>
              <li>Control de acceso limitado únicamente al responsable del tratamiento</li>
              <li>Registro de actividad y accesos a datos personales</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">8. Cookies y Tecnologías Similares</h2>
            <p>
              Este sitio web no utiliza cookies de seguimiento ni analíticas de terceros. Únicamente se emplean cookies técnicas esenciales para el correcto funcionamiento del sitio web.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-3">9. Modificaciones de la Política</h2>
            <p>
              SoldIA se reserva el derecho a modificar esta política de privacidad para adaptarla a novedades legislativas. Los cambios se anunciarán en esta página con razonable antelación.
            </p>
          </section>

          <div className="mt-8 p-4 bg-muted rounded-lg border border-border">
            <p className="text-xs">
              <strong>© 2025 SoldIA - Soluciones Digitales. Todos los derechos reservados.</strong>
            </p>
            <p className="text-xs mt-2">
              Servicio: Cripto Fácil | Última actualización: Octubre 2025
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
