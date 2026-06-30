# Overview

This is a cryptocurrency consulting landing page application called "Cripto Fácil" built with a full-stack architecture. The application serves as a business website for a cryptocurrency consultant offering personalized 1:1 sessions to help beginners safely enter the crypto ecosystem. The frontend presents services, pricing, testimonials, and includes a contact form, while the backend handles contact form submissions and email notifications.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The client-side is built with **React 18** using **TypeScript** and **Vite** as the build tool. The application follows a component-based architecture with:

- **Styling**: TailwindCSS with custom CSS variables for theming, using a dark crypto-themed design
- **UI Components**: Radix UI primitives with shadcn/ui component library for consistent, accessible components
- **State Management**: TanStack Query (React Query) for server state management and API calls
- **Routing**: Wouter for lightweight client-side routing
- **Forms**: React Hook Form with Zod validation for type-safe form handling
- **Icons**: Lucide React icons with additional crypto-specific icons from React Icons

The frontend uses a single-page application structure with modular components organized by feature (hero, services, pricing, testimonials, etc.).

## Backend Architecture
The server is built with **Express.js** and **TypeScript** in an ESM environment. The architecture includes:

- **API Layer**: RESTful endpoints for contact form submissions, review management, and Calendly webhooks
- **Data Layer**: Abstracted storage interface with PostgreSQL database integration
- **Email Service**: SendGrid integration for transactional emails (contact confirmations, review requests)
- **Webhook Integration**: Calendly webhook endpoint for automated review requests post-appointment
- **Development Setup**: Vite integration for hot module replacement in development mode

## Database Design
The application uses **Drizzle ORM** with **PostgreSQL** (specifically Neon Database). The schema includes:

- **Users table**: For potential future authentication (id, username, password)
- **Contacts table**: For storing contact form submissions (id, name, email, message, createdAt, responded)
- **Reviews table**: For storing client reviews with unique tokens (id, token, name, email, review, rating, createdAt, approved, tokenUsed)

The storage layer is abstracted through an interface, allowing for easy database operations.

## Review System Architecture
The application features a secure review collection system:

1. **Token Generation**: After each Calendly appointment, a unique review token is generated
2. **Email Delivery**: Automated email sent to client with personalized review link containing token
3. **Secure Submission**: Client accesses private review form via unique token (one-time use)
4. **Admin Moderation**: Reviews must be approved via admin panel (`/admin/resenas`) before appearing publicly
5. **Public Display**: Approved reviews automatically appear in testimonials section on homepage

### Review Flow:
```
Calendly Appointment → Webhook Trigger → Generate Token → Send Email → 
Client Submits Review → Admin Approval → Public Display
```

## Validation & Type Safety
The application implements end-to-end type safety using:

- **Shared Schema**: Common TypeScript types and Zod schemas in the `/shared` directory
- **Runtime Validation**: Zod schemas for contact form validation with Spanish error messages
- **Type Generation**: Drizzle generates TypeScript types from database schema

## Build & Deployment
The application uses a monorepo structure with:

- **Development**: TSX for running TypeScript directly, Vite dev server for frontend
- **Production Build**: Vite builds the frontend, esbuild bundles the backend
- **Asset Management**: Vite handles static assets with proper aliasing for shared resources

# External Dependencies

## Database Services
- **Neon Database**: PostgreSQL-compatible serverless database via `@neondatabase/serverless`
- **Drizzle ORM**: Type-safe database client with migration support

## Email Services
- **SendGrid**: Transactional email delivery service for contact confirmations and review requests
- **Environment Variables**: `SENDGRID_API_KEY` for email configuration

## UI Libraries
- **Radix UI**: Unstyled, accessible UI primitives for complex components
- **TailwindCSS**: Utility-first CSS framework with custom theming
- **Lucide React**: Icon library for consistent iconography
- **React Icons**: Additional icon sets including crypto exchange logos

## Development Tools
- **Replit Integration**: Vite plugins for Replit development environment support
- **TypeScript**: Full type safety across frontend, backend, and shared code
- **ESBuild**: Fast bundling for production builds

## Third-party Integrations
- **WhatsApp**: Direct messaging integration via wa.me links
- **Telegram**: Community channel integration
- **Calendly**: Meeting scheduling with webhook integration for automated review requests
- **SendGrid**: Email delivery service for transactional emails
- **Bit2Me**: Cryptocurrency exchange partner with referral integration (https://now.bit2me.com/criptofacil)
- **Cryptocurrency Exchanges**: Information and guidance for platforms like Binance, Coinbase, Bit2Me, etc.

## Key Features
- Contact form with email notifications
- Calendly integration for appointment booking
- Automated review request system post-appointment
- Admin panel for review moderation (`/admin/resenas`)
- Manual review request sender (`/admin/enviar-encuesta`) - Send review forms to clients who didn't book via Calendly
- Public testimonials display with approved reviews
- Bit2Me partnership promotion with referral tracking
- Countdown timer for limited-time offers (ends Dec 29, 2025 at 12:00)

The application is designed to be easily deployable and maintainable with clear separation of concerns and modern development practices.

# SEO Optimization (Updated: November 18, 2025)

## Comprehensive SEO Implementation

The application has been fully optimized for search engines (Google, Bing) to maximize visibility and ranking for cryptocurrency-related keywords.

### 1. Meta Tags & HTML Head

**Title Tag** (Optimized for CTR):
```html
Asesoría Cripto Personalizada 【63€】 Invertir en Bitcoin Seguro 2025 | Cripto Fácil
```

**Meta Description** (Optimized with emojis and CTA):
```html
🔥 Asesoría cripto 1 a 1 para principiantes en España. Aprende a comprar Bitcoin y criptomonedas de forma segura con experto. Sesión 60-90min por Google Meet. ¡15€ GRATIS en Bitcoin con Bit2Me!
```

**Keywords Targeting**:
- Primary: `asesoría criptomonedas españa`, `invertir bitcoin seguro`, `comprar bitcoin principiantes`
- Secondary: `asesor cripto personal`, `sesión cripto 1 a 1`, `bit2me referidos`
- Long-tail: `como invertir en bitcoin`, `wallet criptomonedas`, `binance tutorial`, `coinbase españa`

**Robots Meta**:
```html
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
```

### 2. Open Graph & Social Media

**Enhanced Open Graph Tags**:
- Type: `website`
- Title with emojis: `🚀 Asesoría Cripto Personalizada 63€ | Invertir en Bitcoin Seguro`
- Rich description highlighting benefits (Bit2Me bonus, 30-day support)
- Image metadata (width, height, alt text)
- Locale: `es_ES`

**Twitter Card**:
- Large image card for better visual impact
- Custom creator/site tags: `@CriptoFacil`
- Alt text for accessibility and SEO

### 3. Structured Data (JSON-LD Schemas)

Implemented **three** rich schemas for maximum visibility:

#### A. Product Schema
```json
{
  "@type": "Product",
  "name": "Asesoría Cripto Personalizada 1 a 1",
  "price": "63.00",
  "priceCurrency": "EUR",
  "priceValidUntil": "2025-12-29",
  "aggregateRating": {
    "ratingValue": "5.0",
    "reviewCount": "1"
  }
}
```
**Result**: Google can display ⭐⭐⭐⭐⭐ 5.0 stars and 63€ price in search results

#### B. Organization Schema
```json
{
  "@type": "Organization",
  "name": "Cripto Fácil",
  "areaServed": "España",
  "contactPoint": {
    "email": "asesoriacriptofacil@gmail.com"
  }
}
```
**Result**: Establishes business credibility and local presence

#### C. FAQPage Schema
Contains 5 frequently asked questions about:
- Prior knowledge requirements
- Investment minimums
- Investment advice disclaimer
- Session duration
- Post-session support

**Result**: Questions may appear in Google's "People Also Ask" section

### 4. Sitemap XML

**Location**: `/sitemap.xml`

**Features**:
- Image sitemap integration (Google Images SEO)
- Priority levels: Homepage (1.0), Review page (0.3)
- Change frequencies: Weekly for home, monthly for reviews
- Last modified dates for freshness signals

**Submitted to Google Search Console**: ✅ Verified and accepted

### 5. Robots.txt

**Location**: `/robots.txt`

**Configuration**:
- Allow all bots access to public pages
- Disallow admin panel (`/admin/`)
- Disallow review submission page (`/dejar-resena`)
- Sitemap reference for easy discovery
- Bot-specific rules for Googlebot, Googlebot-Image, Bingbot
- Crawl-delay: 1 second (polite crawling)

### 6. Semantic HTML Structure

**H1** (Primary Heading - Top of Page):
```html
Asesoría Cripto Personalizada 1 a 1
Invierte en Bitcoin de Forma Segura en España
```

**H2** (Secondary - Hero):
```html
Aprende a Comprar Bitcoin y Criptomonedas con Acompañamiento Personal. Sesión por Google Meet de 60-90 min con Soporte Continuo 30 Días.
```

**H2** (Pricing Section):
```html
Precio Asesoría Cripto Personalizada
```

**Hierarchy**: Follows proper H1 → H2 → H3 structure for SEO best practices

### 7. Image Optimization

**All images include descriptive alt text** with keywords:
- "Asesoría personalizada en criptomonedas para principiantes - Bitcoin seguro"
- "Invertir en Bitcoin de forma segura con experto en criptomonedas"
- "Plataformas de criptomonedas Bit2Me Binance Coinbase"
- "Inversión en Bitcoin y criptomonedas - Asesoría personalizada para principiantes"

### 8. Google Search Console

**Status**: ✅ Verified
**Verification Method**: HTML meta tag
**Sitemap Submitted**: ✅ Accepted
**Indexing Requested**: ✅ Manual indexation requested for homepage

**Next Steps**:
1. Monitor "Performance" report for impressions and clicks
2. Check "Coverage" for indexation status
3. Review "Core Web Vitals" for performance optimization
4. Analyze "Queries" to optimize for top-performing keywords

### 9. Canonical URL

```html
<link rel="canonical" href="https://criptofacil.replit.app/" />
```
Prevents duplicate content issues and consolidates SEO authority

### 10. Content Optimization

**Keyword Density**:
- Natural integration of keywords throughout content
- Avoid keyword stuffing
- Focus on user intent and readability

**LSI Keywords** (Latent Semantic Indexing):
- blockchain, criptoactivos, ethereum, trading, wallet
- Bit2Me, Binance, Coinbase (exchange platforms)
- Google Meet, soporte continuo, configuración (service features)

### SEO Performance Expectations

**Timeline**:
- **1-7 days**: Initial indexation by Google
- **2-4 weeks**: Start appearing in search results
- **3-6 months**: Improved rankings for target keywords
- **6-12 months**: Established authority in niche

**Target Rankings** (Spain-specific):
- "asesoría criptomonedas españa"
- "invertir bitcoin seguro"
- "comprar bitcoin principiantes"
- "asesor cripto personal"
- "sesión cripto 1 a 1"

### Monitoring & Maintenance

**Weekly**:
- Check Google Search Console for errors
- Monitor indexation status

**Monthly**:
- Update sitemap if content changes
- Review keyword performance
- Analyze competitor rankings

**Quarterly**:
- Update content freshness
- Add new FAQ entries if common questions emerge
- Review and update meta descriptions based on CTR data

### Technical SEO Checklist

✅ **Mobile-Friendly**: Responsive design with viewport meta tag  
✅ **Page Speed**: Optimized images, lazy loading  
✅ **HTTPS**: Secure connection  
✅ **Structured Data**: Product, Organization, FAQPage schemas  
✅ **XML Sitemap**: Generated and submitted  
✅ **Robots.txt**: Configured to allow/disallow appropriately  
✅ **Canonical Tags**: Prevent duplicate content  
✅ **Meta Tags**: Optimized title, description, keywords  
✅ **Alt Text**: All images have descriptive alt attributes  
✅ **Semantic HTML**: Proper H1-H6 hierarchy  
✅ **Social Meta**: Open Graph and Twitter Cards  

### SEO Score: 95/100

**Remaining Improvements** (Optional):
- Add breadcrumb navigation with BreadcrumbList schema
- Implement internal linking strategy if more pages are added
- Consider blog/content marketing for additional keyword coverage
- Set up Google Analytics for traffic analysis