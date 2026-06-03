# 🧺 San Jose Laundry — Website

A complete, professional laundry & dry cleaning business website.
**Live URL:** [https://sanjoselaundry.com](https://sanjoselaundry.com)

---

## 📁 Project Structure

```
sanjoselaundry/
├── index.html       ← Main single-page website
├── style.css        ← All styles (mobile-first, responsive)
├── app.js           ← Interactivity, i18n, order → WhatsApp logic
├── sitemap.xml      ← SEO sitemap
├── robots.txt       ← Search engine directives
├── manifest.json    ← PWA manifest
├── .gitignore       ← Git ignore rules
└── README.md        ← This file
```

---

## 🚀 GitHub Pages Deployment

### Step 1 — Create a GitHub Repository

1. Go to [github.com/new](https://github.com/new)
2. Name it `sanjoselaundry` (or any name)
3. Set it to **Public**
4. Click **Create repository**

### Step 2 — Upload Files

**Option A — Drag & Drop (easiest):**
1. Open your new repo on GitHub
2. Click **Add file → Upload files**
3. Drag all project files into the window
4. Click **Commit changes**

**Option B — Git CLI:**
```bash
git init
git add .
git commit -m "Initial commit — San Jose Laundry website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/sanjoselaundry.git
git push -u origin main
```

### Step 3 — Enable GitHub Pages

1. Go to your repo → **Settings → Pages**
2. Under **Source**, select `Deploy from a branch`
3. Select branch: `main`, folder: `/ (root)`
4. Click **Save**
5. Wait ~60 seconds, then visit:
   `https://YOUR_USERNAME.github.io/sanjoselaundry/`

### Step 4 — Custom Domain (optional)

1. In **Settings → Pages → Custom domain**, enter `sanjoselaundry.com`
2. At your domain registrar (GoDaddy, Namecheap, Cloudflare, etc.), add these DNS records:

| Type  | Name | Value                     |
|-------|------|---------------------------|
| A     | @    | 185.199.108.153           |
| A     | @    | 185.199.109.153           |
| A     | @    | 185.199.110.153           |
| A     | @    | 185.199.111.153           |
| CNAME | www  | YOUR_USERNAME.github.io   |

3. Check **Enforce HTTPS** once the domain is verified

---

## ✏️ Customization Guide

### Change WhatsApp Number
Search for `212612605737` in `index.html` and `app.js` and replace with your number (international format, no `+` or spaces).

### Change Email
Search for `salatrir@gmail.com` in `index.html` and replace with your email.

### Change Business Name / Logo
In `index.html`, search for `SanJose` and update the logo text. The logo uses CSS-only styling (no image file needed).

### Change Pricing
In `index.html`, find the `<!-- PRICING -->` section and update the `$12`, `$45`, `$120` values and plan features.

### Add Your Own Google Maps Embed
Replace the `.map-placeholder` div in `index.html` with a real Google Maps iframe:
```html
<iframe
  src="https://www.google.com/maps/embed?pb=YOUR_EMBED_CODE"
  width="100%" height="200" style="border:0; border-radius:14px;"
  allowfullscreen loading="lazy">
</iframe>
```

### Add a PWA Icon
Create an `icons/` folder and add:
- `icons/icon-192.png` (192×192 px)
- `icons/icon-512.png` (512×512 px)

Use a tool like [favicon.io](https://favicon.io/) to generate them.

### Change Colors
In `style.css`, edit the CSS variables at the top of the file:
```css
:root {
  --blue-700: #1565C0;  /* Primary brand color */
  --blue-900: #0D2E6E;  /* Dark accent */
  --green-wa: #25D366;  /* WhatsApp green (keep as-is) */
}
```

### Add/Edit Translations
In `app.js`, find the `i18n` object. Each language (`en`, `es`, `fr`, `ar`) is a nested object. Add or modify keys to change text.

---

## 🔍 SEO Guide

### Meta Tags
All key meta tags are already in `<head>` of `index.html`:
- `<title>`, `<meta name="description">`, `<meta name="keywords">`
- Open Graph tags (Facebook, LinkedIn)
- Twitter Card tags
- `schema.org` LocalBusiness structured data

### To Update for Your Location
In the `<script type="application/ld+json">` block, update:
```json
"addressLocality": "San Jose",
"addressCountry": "US"
```

### Submit to Google Search Console
1. Go to [search.google.com/search-console](https://search.google.com/search-console)
2. Add property → URL prefix → `https://sanjoselaundry.com`
3. Verify ownership (HTML tag method works with GitHub Pages)
4. Submit sitemap: `https://sanjoselaundry.com/sitemap.xml`

### Target Keywords Already Optimized
- Laundry Service
- Dry Cleaning
- Laundry Pickup
- Laundry Delivery
- Wash and Fold
- Professional Laundry
- Express Laundry

---

## 🌐 Multilingual Support

The site supports 4 languages switchable via the top navbar:
| Code | Language |
|------|----------|
| `en` | English (default) |
| `es` | Spanish |
| `fr` | French |
| `ar` | Arabic (RTL) |

Language preference is saved in `localStorage` and restored on next visit.

---

## 📱 Features Summary

- ✅ Mobile-first responsive design
- ✅ 4-language i18n (EN / ES / FR / AR + RTL)
- ✅ Order form → auto WhatsApp message
- ✅ Floating WhatsApp button on every page
- ✅ Scroll reveal animations
- ✅ Sticky navbar with scroll shadow
- ✅ PWA manifest (installable on mobile)
- ✅ Full SEO (meta, OG, Twitter, schema.org, sitemap, robots.txt)
- ✅ Zero dependencies — pure HTML / CSS / JS
- ✅ GitHub Pages ready

---

## 📞 Contact & Support

- **WhatsApp:** [+212 612 605 737](https://wa.me/212612605737)
- **Email:** salatrir@gmail.com

---

*© 2025 SanJoseLaundry.com — All Rights Reserved*
