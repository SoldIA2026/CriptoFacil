import { nanoid } from 'nanoid';

// Script para generar enlace de reseña manualmente
// Uso: tsx generate-review-link.ts "Nombre del Cliente" "email@ejemplo.com"

const clientName = process.argv[2] || 'Laura Pérez';
const email = process.argv[3] || 'lauraperez_93@hotmail.es';

const token = nanoid(32);
const reviewUrl = `https://criptofacil.replit.app/dejar-resena?token=${token}`;

console.log('\n╔════════════════════════════════════════════════════════════════╗');
console.log('║         🔗 ENLACE DE RESEÑA GENERADO                          ║');
console.log('╚════════════════════════════════════════════════════════════════╝\n');
console.log(`👤 Cliente: ${clientName}`);
console.log(`📧 Email: ${email}`);
console.log(`🔑 Token: ${token}\n`);
console.log('🔗 ENLACE:\n');
console.log(`   ${reviewUrl}\n`);
console.log('─────────────────────────────────────────────────────────────────');
console.log('💬 MENSAJE PARA ENVIAR POR WHATSAPP:\n');
console.log(`¡Hola ${clientName}! 👋

Esperamos que tu sesión de asesoría cripto haya sido útil.

Nos encantaría conocer tu opinión para seguir mejorando nuestro servicio. Solo te tomará 2 minutos:

${reviewUrl}

¡Gracias por confiar en Cripto Fácil! ⭐`);
console.log('\n─────────────────────────────────────────────────────────────────');
console.log('\n⚠️  IMPORTANTE: Debes insertar este token en la base de datos.');
console.log('    Ejecuta el siguiente comando SQL:\n');
console.log(`INSERT INTO reviews (token, name, email, review, rating, approved, "tokenUsed")
VALUES ('${token}', '', '${email}', '', 0, false, false);`);
console.log('\n');
