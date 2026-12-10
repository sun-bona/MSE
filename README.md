# Futaba Microfinance – React recreation

Recreation of https://www.futabamfi.com.kh/kh/home with React 18, JavaScript (JSX), CSS3,
Bootstrap 5, React Bootstrap, React Router DOM and React Icons (built with Vite).

## Run

```bash
npm install
npm run dev      # http://localhost:5173  (redirects to /kh/home)
npm run build    # production build in dist/
```

## Structure

- `src/layouts/MainLayout.jsx` – header, footer, language context, scroll-to-top
- `src/components/` – TopBar, NavMenu (dropdowns + mobile), HeroSlider, ContactBox, VisitorStats, Footer, GoTop, PageBanner, `useForm`
- `src/cards/HomePanelCard.jsx` – the three home cards
- `src/data/` – navigation, home content, site info, inner-page content (`sectionContent.js`)
- `src/page/` – Home, SectionPage (all About/Product/Media/Report pages), Client, Contact, LoanRequest, Feedback, Career, SiteMap, NotFound
- `src/styles/` – `variables.css` (brand colors and fonts), global, header, home, footer, forms

Routes: `/kh/...` and `/en/...`, matching the original URL scheme. The KH/EN buttons keep you on the same page.

## Known gaps and substitutions

1. **Colors, fonts and spacing are assumptions.** Only the page text and structure were readable, not the
   original CSS or a rendered view. Edit `src/styles/variables.css` after sampling real values
   (or send screenshots to tune the rest).
2. **Hero slider photos** were not available, so slides use brand gradients with the six real slide titles.
   Put the real banners in `src/assets/images/` and set them as slide backgrounds in `home.css`.
3. **Images are hot-linked** from futabamfi.com.kh (logo, president photo, vehicle loan, housing loan).
   Download them into `src/assets/images/` and update `src/data/homeData.js` and `siteInfo.js`
   to make the site self-contained.
4. **Inner pages** (About, Products, Media, Reports, Clients, Career) have the correct routes, titles
   and a shared template, but only text confirmed from the home page is filled in. Add the rest in
   `src/data/sectionContent.js`.
5. **No backend.** The Loan Request and Feedback forms validate and log to the console; connect them to an API
   (see the `TODO(backend)` comments). Visitor counters are static numbers in `siteInfo.js`.
6. **Contact page** has no map embed yet.
