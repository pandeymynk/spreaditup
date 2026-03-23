# Spreaditup — Digital Growth Agency Website

Production-ready React website with full routing, 4 inner pages, and clean component architecture.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies (includes React Router)
npm install

# 2. Start dev server  →  http://localhost:3000
npm start

# 3. Build for production
npm run build
```

---

## 📁 Project Structure

```
spreaditup/
├── public/
│   └── index.html                   ← HTML shell + SEO meta tags
├── src/
│   ├── index.js                     ← Entry point — wraps app in BrowserRouter
│   ├── App.jsx                      ← Root router — all routes defined here
│   │
│   ├── data/
│   │   └── index.js                 ← ⭐ ALL site content in one place
│   │
│   ├── styles/
│   │   └── global.css               ← CSS variables, reset, animations, utilities
│   │
│   ├── hooks/
│   │   ├── useScrollReveal.js       ← Scroll-in animations (IntersectionObserver)
│   │   ├── useScrolled.js           ← Navbar scroll detection
│   │   └── useFormState.js          ← Contact form state + validation
│   │
│   ├── pages/                       ← Full inner pages (React Router)
│   │   ├── AboutUs.jsx              ← /about
│   │   ├── CaseStudies.jsx          ← /case-studies  (filterable, expandable)
│   │   ├── PrivacyPolicy.jsx        ← /privacy-policy  (Indian law)
│   │   └── TermsOfService.jsx       ← /terms  (Indian jurisdiction)
│   │
│   └── components/
│       ├── Navbar.jsx               ← Sticky nav with Company dropdown
│       ├── Hero.jsx
│       ├── Ticker.jsx
│       ├── Services.jsx
│       ├── Process.jsx
│       ├── Results.jsx
│       ├── PlatformsTable.jsx
│       ├── Pricing.jsx
│       ├── WhyUs.jsx
│       ├── FAQ.jsx
│       ├── Contact.jsx              ← Contact labels only (no raw email/phone shown)
│       ├── Footer.jsx               ← Privacy-safe contact pills + router links
│       ├── ScrollTop.jsx
│       └── ui/
│           ├── SectionHeader.jsx    ← Reusable heading block
│           ├── FormInput.jsx        ← Reusable input / textarea / select
│           └── PageLayout.jsx       ← Shared wrapper for all inner pages
└── package.json                     ← react-router-dom v6 included
```

---

## 🗺️ Routes

| URL                | Page              |
|--------------------|-------------------|
| `/`                | Home (all sections) |
| `/about`           | About Us          |
| `/case-studies`    | Case Studies      |
| `/privacy-policy`  | Privacy Policy    |
| `/terms`           | Terms of Service  |

---

## ✏️ How to Edit Content

**Everything lives in `src/data/index.js`** — open it and find labelled exports for every section.

| Export              | Controls                                        |
|---------------------|-------------------------------------------------|
| `CONTACT_INFO`      | Email, phone, location (used across all pages)  |
| `NAV_LINKS`         | Home page navigation anchors                    |
| `TICKER_ITEMS`      | Scrolling marquee                               |
| `HERO_STATS`        | 4 stat pills                                    |
| `SERVICES`          | Service cards                                   |
| `PROCESS_STEPS`     | 4-step process                                  |
| `RESULTS_STATS`     | Big number stats                                |
| `PLATFORMS`         | Platform table rows                             |
| `PRICING_PLANS`     | All 3 tiers with features                       |
| `PRICING_NOTES`     | Contract / Payment / Budget / Reporting notes   |
| `WHY_US_ITEMS`      | Why Spreaditup cards                            |
| `FAQ_ITEMS`         | Accordion Q&A                                   |
| `FOOTER_LINKS`      | Footer nav links (services + company pages)     |

To update page content (About Us, Case Studies, etc.) edit the respective file in `src/pages/`.

---

## 🎨 Changing Colours / Fonts

Edit the `:root` block at the top of `src/styles/global.css`:

```css
:root {
  --color-purple:    #7c3aed;   /* Main brand purple */
  --color-gold:      #D4A017;   /* Gold accent        */
  --color-bg:        #0A0812;   /* Page background    */
  --color-bg-card:   #110E24;   /* Card backgrounds   */
  /* ... all other variables */
}
```

---

## 🔒 Privacy & Contact Display

- **Footer contact** — shows "Email Us" and "Call Us" labels only; raw address/number revealed on click
- **Contact section** — same approach, labels only
- **Legal pages** — Privacy Policy and Terms of Service use Indian law (IT Act 2000, Jammu jurisdiction)

---

## 📦 Deployment

### Vercel (recommended — free)
```bash
npm install -g vercel
vercel --prod
```

### Netlify
```bash
npm run build
# Drag & drop the build/ folder to app.netlify.com/drop
```

### cPanel / Shared Hosting
```bash
npm run build
# Upload contents of build/ to public_html/
# Add a .htaccess file for React Router:
```
```apache
# .htaccess — add this to public_html/ for client-side routing
Options -MultiViews
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteRule ^ index.html [QSA,L]
```

### Nginx
```nginx
location / {
  try_files $uri $uri/ /index.html;
}
```

> ⚠️ **Important for all hosts:** React Router needs the server to redirect all routes to `index.html`. Without this, refreshing `/about` will give a 404.

---

## 🛠 Tech Stack

- **React 18**
- **React Router v6** — client-side routing
- **Pure CSS** — CSS custom properties, no framework
- **IntersectionObserver** — scroll reveal animations
- **Zero external UI libraries**

---

## 📞 Contact

**Sawan Manhas** — Jammu, India  
Email Us · Call Us (see website for details)
