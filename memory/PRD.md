# Tamara Tours Los Cabos - PRD

## Original Problem Statement
Sitio web turístico moderno para Tamara Tours Los Cabos (Cabo San Lucas, México). Tours marítimos al Arco, playas, fauna marina. Bilingüe ES/EN. Reservas vía WhatsApp.

## Architecture
- Backend: FastAPI + MongoDB (Motor async)
- Frontend: React 19 + Tailwind + framer-motion + shadcn/ui
- i18n custom (ES/EN context)
- WhatsApp deep links via api.whatsapp.com/send

## User Personas
- Turista mexicano (familias) - busca tours seguros en Cabo
- Turista internacional (US/CA) - viaje vacacional
- Parejas - tour atardecer
- Fotógrafos/aventureros - tour fauna marina

## Core Requirements (Static)
- 3 tours con precios MXN ($250 / $450 / $600)
- Botón flotante WhatsApp con pulse
- Navbar transparente que oscurece al scroll
- Toggle ES/EN
- Formulario contacto → DB + WhatsApp
- WhatsApp: +52 1 742 120 2581
- Email: rodolfo34555@icloud.com
- Marina Cabo San Lucas

## Implemented (2025-12)
- Hero con CTA WhatsApp y stats
- 3 tarjetas de tours (Arco/Atardecer/Fauna) con reserva WA
- 6 experiencias con íconos lucide
- Nosotros con 4 bullets
- Galería bento estilo Instagram (6 imágenes)
- 3 testimonios 5 estrellas
- FAQ con 4 preguntas (Shadcn Accordion)
- Contacto con formulario + datos + horarios
- Footer
- Floating WhatsApp con animación pulse
- Toggle idioma ES/EN funcional
- Backend: POST/GET /api/contact, POST/GET /api/status

## Prioritized Backlog
- P1: Integrar Resend para envío de emails (esperando API key del usuario)
- P1: Fotos reales del cliente (actualmente stock de Unsplash/Pexels)
- P2: Sistema de reservas con disponibilidad/calendario
- P2: Pagos Stripe (anticipo)
- P3: Blog SEO sobre Cabo
- P3: Analytics dashboard

## Next Tasks
- Pedir API key de Resend cuando esté disponible
- Reemplazar fotos placeholder con fotos reales del cliente
