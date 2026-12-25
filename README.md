# Devraj Kulkarni — Executive & Multi-Business Entrepreneur Portfolio

A luxury, fully responsive **7-page multi-page portfolio website** created for a fictional Indian businessman, investor, and multi-business founder (**Devraj Kulkarni**, Chairman of *Kulkarni Holdings & Ventures*).

> **Disclaimer:** All individuals, company names, office addresses, phone numbers, email addresses, awards, metrics, and project case studies displayed in this website are **entirely fictional demonstration content** created solely for client presentation and portfolio showcase purposes.

---

## Designer Credit

**Designed & Developed by [Parth Patel](https://www.linkedin.com/in/parth-patel-6868a6434?utm_source=share_via&utm_content=profile&utm_medium=member_android)**

---

## Key Features

- **Genuine Multi-Page Architecture:** 7 independent, interlinked HTML5 pages with shared luxury navigation and footer.
- **Luxury Corporate Branding:** Deep Black (`#0B0B0C`), Champagne Gold (`#C8A96A`), Premium White (`#FAF8F4`), Charcoal Grey (`#1E1E22`), and Subtle Beige (`#EDE8DE`).
- **Editorial Typography:** *Cormorant Garamond* (Display headings) paired with *Plus Jakarta Sans* (Body & UI).
- **Custom SVG Brand Identity:** Monogram `DK` emblem, favicon, and six bespoke minimalist SVG logo marks for each fictional business.
- **Responsive Across Devices:** Built with Bootstrap 5 grid and fluid CSS breakpoints for Android, iOS, tablets, laptops, and desktop monitors.
- **Interactive Features:**
  - Transparent-to-solid sticky navbar on scroll
  - Smooth scroll-reveal animations (`IntersectionObserver`)
  - Animated portfolio counters (explicitly labelled as fictional demonstration data)
  - Interactive **Explore Business** executive dossier modal (`businesses.html`)
  - Filterable Projects & Investments showcase (`projects.html`)
  - Responsive CSS masonry Media Gallery with category filters and keyboard-accessible fullscreen lightbox (`gallery.html`)
  - Client-side validated Contact & Collaboration enquiry form with URL pre-selection (`contact.html`)
  - Back-to-top floating button

---

## Pages Included

| Page | File | Purpose |
|------|------|---------|
| 1. Home | `index.html` | Full-screen portrait hero, executive overview, demo metrics, vision quote, six ventures highlight, philosophy & CTA |
| 2. About Me | `about.html` | Editorial biography, mission & vision, leadership approach, milestone timeline & personal values |
| 3. My Business Empire | `businesses.html` | Six fictional businesses across Real Estate, Tech, Retail, Hospitality, Finance & Media with interactive dossier modal |
| 4. Achievements | `achievements.html` | Illustrative benchmarks, leadership achievements, fictional sample awards & expansion timeline |
| 5. Projects & Investments | `projects.html` | Nine detailed project cards with dynamic category filtering |
| 6. Media & Gallery | `gallery.html` | Responsive masonry gallery with filters and fullscreen lightbox modal |
| 7. Contact & Collaboration | `contact.html` | Four enquiry pathways, validated contact form, placeholder directory & social links |

---

## Folder Structure

```text
businessman-portfolio/
├── index.html
├── about.html
├── businesses.html
├── achievements.html
├── projects.html
├── gallery.html
├── contact.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── images/          # Local high-resolution editorial & corporate photography
│   ├── icons/           # SVG monogram favicon
│   └── logos/           # Custom SVG monogram & 6 company emblems
└── README.md
```

---

## Technology Stack

- **HTML5** (semantic markup, SEO meta tags, single `<h1>` per page)
- **CSS3** (custom properties, CSS Grid, Flexbox, responsive masonry columns)
- **JavaScript (ES6+)** (vanilla, zero build step required)
- **Bootstrap 5.3.3** & **Bootstrap Icons 1.11.3** (via jsDelivr CDN)
- **Google Fonts** (*Cormorant Garamond* & *Plus Jakarta Sans*)

---

## Local Preview

Since this is a pure static multi-page site with relative paths, you can preview it immediately:

```bash
# Option 1: Python built-in server
cd businessman-portfolio
python3 -m http.server 8080
# Open http://localhost:8080

# Option 2: Node.js serve
npx serve .
```

Or simply open `index.html` in any modern web browser.

---

## Deployment Instructions

### Option A — Deploy to GitHub Pages
1. Create a new repository on GitHub (e.g., `businessman-portfolio`).
2. Push the contents of `businessman-portfolio/` to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial luxury portfolio release"
   git branch -M main
   git remote add origin https://github.com/<your-username>/businessman-portfolio.git
   git push -u origin main
   ```
3. Go to **Repository → Settings → Pages**.
4. Under **Source**, choose **Deploy from a branch**, select `main` and `/ (root)`, and click **Save**.
5. Your site will be live at `https://<your-username>.github.io/businessman-portfolio/`.

### Option B — Deploy to Vercel
1. Push the repository to GitHub (steps 1–2 above).
2. Sign in to [Vercel](https://vercel.com) and click **Add New → Project**.
3. Import your `businessman-portfolio` repository.
4. Keep **Framework Preset** as `Other` (no build command or output directory override needed — static root HTML files work automatically).
5. Click **Deploy**. Every page (`index.html`, `about.html`, `businesses.html`, etc.) works seamlessly with zero configuration.

---

## License & Attribution

All sample company profiles, imagery descriptions, and metrics are fictional demonstration content. Portfolio designed and developed by **Parth Patel** ([LinkedIn](https://www.linkedin.com/in/parth-patel-6868a6434?utm_source=share_via&utm_content=profile&utm_medium=member_android)).
