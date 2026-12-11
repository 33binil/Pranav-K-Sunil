# Pranav K Sunil — Portfolio Website

Personal portfolio for **Pranav K Sunil**, Founder & CEO of **Zephora Mentor** and Director of Sales & Marketing at **Bian Trois Ventures Pvt Ltd**, based in Kollam, Kerala, India. Built with Vite, React (JavaScript), Tailwind CSS, and Motion.

---

## Performance, Prerendering & Crawlability

Because this is a single-page Vite + React application, static SEO metadata, Open Graph/Twitter social cards, the JSON-LD `Person` schema, and a `<noscript>` fallback are embedded directly in `index.html` so search engines and social link crawlers (WhatsApp, LinkedIn, Instagram, X) read complete metadata immediately without waiting for JavaScript execution.

### Recommended Prerendering Setup
To ensure full HTML snapshots are served to every crawler while keeping Vercel/Netlify builds fast and dependency-free (avoiding Puppeteer-based build failures on serverless CI):
- **Vercel / Netlify Prerendering (Recommended)**: Deploy on Vercel or enable **Netlify Prerendering** in Site Settings -> Build & deploy -> Post processing -> Prerendering. This serves fully rendered DOM snapshots to search and AI crawlers automatically at the edge.
- **Alternative (`vite-plugin-prerender`)**: If deploying to static hosting without edge prerendering, you can install `vite-plugin-prerender` locally with `@prerenderer/renderer-puppeteer` to emit static HTML during `npm run build`.
- **Fonts & Media**: Primary display (`Lora`) and body (`Plus Jakarta Sans`) Google Fonts load with `display=swap` and `<link rel="preload" as="style">`. The hero portrait uses WebP (`/pranav-k-sunil-profile.webp`) with explicit dimensions (`1086x1448`) and high fetch priority, while secondary images lazy-load cleanly.

### Sitemap Maintenance Note
`public/sitemap.xml` currently indexes the single portfolio homepage (`/`). Update `public/sitemap.xml` with new `<url>` entries and refreshed `<lastmod>` dates whenever additional routes or dedicated pages (e.g. blog, speaking archive, or case study pages) are added.

---

## SEO Checklist

Complete these steps before and right after going live on your production domain:

1. **Replace `[YOUR_DOMAIN]`**:
   - `index.html`: Update `<link rel="canonical">`, `og:url`, and JSON-LD `url` and `image` fields with your live HTTPS URL (e.g. `https://pranavksunil.com`).
   - `public/robots.txt`: Replace `[YOUR_DOMAIN]` in the `Sitemap:` directive.
   - `public/sitemap.xml`: Replace `[YOUR_DOMAIN]` inside `<loc>` and update `<lastmod>` if deploying on a later date.
   - `src/data/portfolio.js`: Update `seo.siteUrl`.
2. **Add LinkedIn & Instagram URLs**:
   - Replace the placeholder URLs in the JSON-LD `sameAs` array in `index.html`.
   - Add the live links to `contact.linkedin`, `contact.instagram`, and `seo.socialLinks` in `src/data/portfolio.js`.
3. **Verify `alumniOf` in JSON-LD**:
   - Confirm `"SEA College of Science, Commerce and Arts"` in `index.html` matches your preferred academic attribution, or adjust/remove it if needed.
4. **Confirm or Customize `public/og-image.jpg`**:
   - A `1200x630` Open Graph image placeholder has been generated at `public/og-image.jpg`. Replace it if you want a custom-designed social banner, keeping exact `1200x630` dimensions.
5. **Verify Ownership & Submit Sitemap in Google Search Console**:
   - Uncomment `<meta name="google-site-verification" content="[GOOGLE_VERIFICATION_CODE]" />` in `index.html`, insert your Google Search Console verification token, and deploy.
   - Click **Verify** in Google Search Console, then open **Sitemaps** and submit `[YOUR_DOMAIN]/sitemap.xml`.
   - Optionally uncomment and populate the Google Analytics block in `index.html` when ready to enable analytics.
6. **Test Structured Data & Social Link Previews**:
   - Run your live URL through **Google Rich Results Test** (`https://search.google.com/test/rich-results`) to validate the `Person` schema.
   - Run your live URL through the **Facebook / Meta Sharing Debugger** (`https://developers.facebook.com/tools/debug/`) and **LinkedIn Post Inspector** (`https://www.linkedin.com/post-inspector/`) to verify `og:image` and link preview cards on WhatsApp, LinkedIn, Facebook, and Instagram.

---

## Keyword Placement Map

| Target Keyword / Phrase | Where It Appears |
| --- | --- |
| `Pranav K Sunil` | `<title>`, meta description, `<h1>` hero heading, JSON-LD `name`, About bio, Footer |
| `Pranav K Sunil, Founder & CEO of Zephora Mentor` | Hero tagline (`src/data/portfolio.js`), About bio, `<title>` / meta description |
| `Entrepreneur and marketing professional in Kollam, Kerala` | About bio (`src/data/portfolio.js`), meta description, JSON-LD `address` |
| `Career guidance and student mentorship in Kerala` | About bio & `Career Guidance` card (`src/data/portfolio.js`), meta description |
| `Youth empowerment and educational awareness sessions` | `Leadership & Speaking` section subtitle (`src/sections/SpeakingSection.jsx`) |
| `Cybersecurity awareness session for students` | `Cybersecurity Awareness` speaking card (`src/data/portfolio.js`) |
| `Sathyameva Jayate awareness session` | `Sathyameva Jayate` speaking card (`src/data/portfolio.js`) |
| `Samadarshan awareness session` | `Samadarshan` speaking card (`src/data/portfolio.js`) |
| `Director of Sales & Marketing, Bian Trois Ventures` | `Bian Trois Ventures` venture card (`src/data/portfolio.js`), Experience timeline, JSON-LD `worksFor` / `hasOccupation` |
