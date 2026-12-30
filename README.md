# Navsaar Studio website

Next.js site for Navsaar Studio, an interior design studio in Powai, Mumbai.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Where to change things

| What | File |
| --- | --- |
| Phone, email, Instagram, address, map | `src/data/site.js` |
| Services | `src/data/services.js` |
| Projects and pictures | `src/data/projects.js`, `public/work/` |
| Colours and layout | `src/app/globals.css` |

The email and Instagram are empty for now. Fill them in `site.js` and they appear across the site.

## Contact form

Copy `.env.example` to `.env.local` and fill it in. On Vercel, add the same names under Environment Variables. The form can send email, save to MongoDB, or do both. With neither set, it points visitors to phone and WhatsApp.
