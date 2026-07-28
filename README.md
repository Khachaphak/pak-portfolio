# Web Portfolio — Cooperative Education 🚀

Personal web portfolio built with [Next.js](https://nextjs.org/), [TypeScript](https://www.typescriptlang.org/),
and [Tailwind CSS](https://tailwindcss.com), made for a Bangkok University cooperative-education
application.

Design direction: dark "data console" theme — Space Grotesk + IBM Plex Mono + IBM Plex Sans Thai,
signal-blue accent, model-card style project entries, animated typing hero. Loosely inspired by the
general idea of a Next.js/Tailwind developer portfolio (structure only) — all components, copy,
color system, and typography here are original and unrelated to any specific existing site's code
or visual identity.

## Development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Where to edit

- `data.ts` — all editable content: projects, skills, certifications, activities. Every field that
  still needs real information is marked with `✎`.
- `components/Hero.tsx` — name, tagline, profile photo placeholder.
- `components/About.tsx` — bio text and supporting photos.
- `components/Contact.tsx` — email, phone, and social links.
- `public/profile/` and `public/projects/` — drop real images here and reference them with
  `<Image src="/profile/photo.jpg" ... />` (see Next.js `Image` docs).

## Deployment

Push to your own GitHub repository, then import it on [Vercel](https://vercel.com) (free tier) for
an instant public URL.
