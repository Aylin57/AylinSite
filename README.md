# Aylin Atamer — Kişiye Özel Online Koçluk

Premium, conversion-focused one-page landing page for a female personal training / online coaching brand.

## Tech Stack

- **Next.js 14** (App Router)
- **React 18**
- **Tailwind CSS**
- **Framer Motion** (subtle animations)
- **TypeScript**

## Features

- Fully responsive, mobile-first design
- WhatsApp conversion-focused (all CTAs lead to WhatsApp)
- Dark feminine color palette
- Turkish language content
- Premium UI with glassmorphism, gradients, subtle animations

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Update WhatsApp number in `src/lib/constants.ts`:
   - Replace `905XXXXXXXXX` with your actual WhatsApp number (including country code, no +)

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000)

## Configuration

- **WhatsApp**: Edit `src/lib/constants.ts` — `WHATSAPP_NUMBER` and `WHATSAPP_MESSAGE`
- **Social links**: Edit `INSTAGRAM_URL` and `EMAIL` in the same file
- **Coach photo**: Replace the placeholder in `src/components/About.tsx` with your image

## Survey Email Delivery (New)

The Services section includes a goal survey that sends a matched starter guide to the user's email.

Create a `.env.local` file:

```bash
RESEND_API_KEY=your_resend_api_key
RESEND_FROM_EMAIL=onboarding@resend.dev
```

Then restart the dev server.

## Build for Production

```bash
npm run build
npm start
```
