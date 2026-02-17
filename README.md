# IDEACT LAB — Laboratori i Politikave Inovative

A production-ready static website for IDEACT LAB, an Albanian non-profit think tank focused on innovative policy research, advisory services, and sustainable development.

## 🚀 Features

- **Modern Tech Stack**: React 18 + TypeScript + Vite
- **Bilingual Support**: Albanian (SQ) and English (EN) with localStorage persistence
- **Responsive Design**: Mobile-first approach with clean, institutional layout
- **Pastel Color Palette**: Beautiful brand colors derived from logo
- **SEO Optimized**: Meta tags, Open Graph, sitemap, robots.txt
- **Accessible**: WCAG 2.1 compliant with proper contrast ratios and focus states
- **Fast Performance**: Optimized for Lighthouse scores ≥90

## 📁 Project Structure

```
ideact-lab-site/
├── public/
│   ├── favicon.svg
│   ├── og-image.png          # 1200×630 OG image
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   ├── Card.tsx
│   │   ├── Footer.tsx
│   │   ├── Head.tsx
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── NewsCard.tsx
│   │   ├── PublicationCard.tsx
│   │   └── Sidebar.tsx
│   ├── i18n/
│   │   ├── en.json
│   │   ├── sq.json
│   │   └── useI18n.tsx
│   ├── pages/
│   │   ├── About.tsx
│   │   ├── Contact.tsx
│   │   ├── Governance.tsx
│   │   ├── Home.tsx
│   │   ├── News.tsx
│   │   └── Publications.tsx
│   ├── styles/
│   │   ├── tokens.css        # CSS variables & design tokens
│   │   ├── globals.css       # Global styles
│   │   └── [component].css   # Component-specific styles
│   └── main.tsx              # App entry point
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## 🎨 Design System

### Color Palette

```css
/* Brand Colors */
--clr-navy: #243746;      /* Primary text & header */
--clr-teal: #1FA2A8;      /* Primary accent */
--clr-green: #37B26C;     /* Success & projects */
--clr-orange: #F28C2E;    /* Warnings & highlights */
--clr-red: #E4554D;       /* Errors */
--clr-yellow: #F2C94C;    /* Cautions */

/* Pastel Tints */
--pastel-navy: #9fb0b9;
--pastel-teal: #8fd3d6;
--pastel-green: #a7dcbc;
--pastel-orange: #f6c999;
--pastel-red: #f1a7a1;
--pastel-yellow: #f8e189;

/* Neutrals */
--fg: #243746;            /* Primary text */
--muted: #5E6C74;         /* Secondary text */
--bg: #F8F9FB;            /* Background */
--clr-border: #E2E8F0;    /* Borders */
```

### Typography

- **Headings**: Poppins (500, 600, 700)
- **Body**: Inter (400, 500, 600, 700)
- **Fallback**: system-ui, -apple-system, Segoe UI

## 🌍 Pages & Routes

| Route | Albanian | English |
|-------|----------|---------|
| `/` | Ballina | Home |
| `/rreth-nesh` | Rreth nesh | About |
| `/qeverisja` | Qeverisja | Governance |
| `/publikime` | Publikime | Publications |
| `/lajme` | Lajme | News |
| `/kontakt` | Kontakt | Contact |

## 🛠️ Development

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Install Dependencies

```bash
cd ideact-lab-site
npm install
```

### Development Server

```bash
npm run dev
```

Visit `http://localhost:5173`

### Build for Production

```bash
npm run build
```

Output: `dist/` folder ready for deployment

### Preview Production Build

```bash
npm run preview
```

### Contact form (Netlify Forms)

The homepage contact form uses **Netlify Forms**. Submissions are sent to **info@ideactlab.org** with no backend or third-party service.

1. Deploy the site to Netlify (build command: `npm run build`, publish directory: `dist`).
2. In **Netlify Dashboard → Forms**, enable form detection. The form `name="contact"` will be listed.
3. Under **Form notifications** (or **Form settings**), add an email notification and set the recipient to **info@ideactlab.org**.

No environment variables or API keys are required. The form includes a honeypot field (`bot-field`) for spam protection.

## 🌐 Internationalization (i18n)

The site supports Albanian (SQ) and English (EN) with a simple custom i18n system:

1. **Language Toggle**: Top-right header button (SQ/EN)
2. **Storage**: Language preference saved in `localStorage`
3. **Translation Files**: 
   - `src/i18n/sq.json` (Albanian)
   - `src/i18n/en.json` (English)

### Adding New Translations

1. Add key-value pairs to both `sq.json` and `en.json`
2. Use in components: `const { t } = useI18n()` then `{t('your.key')}`

## 📧 Contact Form

The contact form is **demonstration-only**. For production:

### Option 1: Formspree

```tsx
<form action="https://formspree.io/f/{YOUR_FORM_ID}" method="POST">
```

### Option 2: Netlify Forms

```tsx
<form name="contact" method="POST" data-netlify="true">
  <input type="hidden" name="form-name" value="contact" />
  {/* ... rest of form */}
</form>
```

## 🚀 Deployment

### Vercel

```bash
npm install -g vercel
vercel
```

### Netlify

```bash
npm install -g netlify-cli
netlify deploy --prod
```

### Build Settings

- **Build Command**: `npm run build`
- **Publish Directory**: `dist`
- **Node Version**: 18+

## ♿ Accessibility

- Semantic HTML5 elements
- ARIA labels where needed
- Keyboard navigation support
- Focus visible states
- Contrast ratio ≥ 4.5:1
- Alt text for images

## 📊 SEO

- Meta descriptions on all pages
- Open Graph tags for social sharing
- Twitter Card tags
- Sitemap.xml with all routes
- Robots.txt allowing all crawlers
- Canonical URLs
- Semantic heading hierarchy

## 📝 Content Management

### Adding Publications

Edit `src/pages/Publications.tsx` and add to the `publications` array:

```tsx
{
  titleSq: 'Titulli Shqip',
  titleEn: 'English Title',
  date: 'Month Year',
  year: '2024',
  pages: 50,
  pdfUrl: '/path/to/pdf',
  excerpt: 'Brief description...'
}
```

### Adding News Items

Edit `src/pages/News.tsx` and add to the `newsItems` array:

```tsx
{
  title: 'News Title',
  excerpt: 'Brief description...',
  category: t('news.category.project'),
  date: 'DD Month YYYY',
  color: 'green' // 'green', 'teal', 'orange', 'yellow'
}
```

## 🎯 Focus Areas

The organization focuses on:

1. **Economic Development** - Zhvillim Ekonomik
2. **Social Cohesion** - Kohezion Social
3. **Good Governance** - Qeverisje e Mirë
4. **Education & Employment** - Arsimi & Punësimi
5. **Environment & Innovation** - Mjedisi & Inovacioni
6. **Digitalization** - Dixhitalizimi
7. **Human Rights** - Të Drejtat e Njeriut

## 📄 License

© 2024 IDEACT LAB. All rights reserved.

## 🤝 Contributing

This is a production website for IDEACT LAB. For inquiries, contact: info@ideactlab.org

## 📞 Contact

**IDEACT LAB**  
Rr. e Elbasanit  
Tiranë, Shqipëri  
Email: info@ideactlab.org

---

Built with ❤️ using React, TypeScript, and Vite
