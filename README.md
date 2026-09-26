# Senela Digital Website

Modern, responsive digital marketing & web services website for **Senela Digital**, built with React (JSX), React Router, Framer Motion and Lucide icons. Plain CSS only, no Tailwind.

## Getting started

```bash
npm install
npm run dev       # start local dev server at http://localhost:5173
npm run build     # production build in /dist
npm run preview   # preview the production build
```

Requires Node.js 18 or newer.

## Where to edit content

Everything you are likely to change lives in `src/data/`, so you rarely need to touch components.

| What | File |
|---|---|
| Phone, email, WhatsApp link, social URLs, logo, tagline | `src/data/siteConfig.js` |
| All services (titles, descriptions, benefits, icons) | `src/data/services.js` |
| Navbar menu and dropdowns | `src/data/navigation.js` |
| Statistics counters | `src/data/stats.js` |
| Process steps | `src/data/process.js` |
| Why Choose Us cards | `src/data/whyChooseUs.js` |
| Portfolio projects and categories | `src/data/portfolio.js` |
| Testimonials | `src/data/testimonials.js` |
| FAQ | `src/data/faq.js` |
| Brand colours, radius, shadows | `src/index.css` (CSS variables) |

### Replacing the logo
Replace `src/assets/images/logo-mark.svg` with your logo (or import a PNG in `siteConfig.js` and set `logo`). Also replace `public/favicon.svg`.

### Adding real portfolio images
Put images in `src/assets/images/`, import them in `src/data/portfolio.js` and add `image: yourImport` to a project. Without an image, an illustrated thumbnail is shown.

### Testimonial photos
Add `avatar: 'image-url'` to a testimonial. Otherwise initials are shown.

## Connecting the contact form to a backend

The form posts JSON to the URL in `VITE_ENQUIRY_API_URL`. Copy `.env.example` to `.env` and set it:

```
VITE_ENQUIRY_API_URL=https://your-api.com/enquiries
```

Payload: `{ name, email, phone, company, service, message, submittedAt, source }`.
Without the variable, the form runs in demo mode and shows the success message. Logic lives in `src/services/enquiryApi.js`.

## Pages & routes

| Route | Page |
|---|---|
| `/` | Home (all sections) |
| `/about` | About Us |
| `/services` | All services (`#digital-marketing`, `#web-services`) |
| `/services/:slug` | Individual service page, e.g. `/services/google-ads` |
| `/portfolio` | Portfolio, filter with `?category=websites`, `ai-video` or `ads` |
| `/testimonials` | Testimonials |
| `/contact` | Contact (supports `?service=Google%20Ads` to pre-select) |
| `/privacy-policy`, `/terms` | Legal placeholders (replace text before launch) |

## Deployment

Because it is a single-page app, the host must send all routes to `index.html`. Already included:
- `public/_redirects` for Netlify
- `vercel.json` for Vercel

For Apache/cPanel hosting, add an `.htaccess` rewrite to `index.html`.

## Project structure

```
src/
├── assets/        images (logo) and icons (brand SVG icons)
├── components/    reusable UI sections (Navbar, Hero, Services, FAQ, ...)
├── data/          all editable content
├── hooks/         small custom hooks
├── pages/         route-level pages
├── services/      API helpers (contact form)
├── styles/        one CSS file per section
├── App.jsx        routes
├── main.jsx       entry point
└── index.css      design tokens and base styles
```
