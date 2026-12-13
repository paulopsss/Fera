# Fera: animal-inspired streetwear website

Final website project. Fera is a small-business site for a streetwear brand where every collection is built around one animal: cheetah, polar bear, wolf and snake.

**Live site:** `https://YOUR-USERNAME.github.io/fera/` (fill in after deploying, see below)

## Pages (7)

| Page | File | What it shows |
| --- | --- | --- |
| Home | `index.html` | Hero carousel, shop by animal, new arrivals, brand message |
| Shop | `shop.html` | All 12 products with filters (animal, type, price) and sorting |
| Product detail | `product.html?id=...` | Photo gallery, size picker, quantity, add to cart, details accordion |
| Lookbook | `lookbook.html` | The story behind each animal collection, with scroll animations |
| About | `about.html` | Brand story, values, key numbers |
| Contact | `contact.html` | Validated contact form and FAQ accordion |
| Cart | `cart.html` | Saved cart with quantity controls and live totals |

Every page shares the same header navigation (hamburger menu on phones) and footer.

## How it meets the requirements

**HTML structure and semantics**
- Semantic landmarks on every page: `header`, `nav` (main, footer and breadcrumb), `main`, `section`, `article`, `aside`, `footer`
- One `h1` per page and a logical heading order; `figure`/`figcaption`, `dl` for stats and totals, `fieldset`/`legend` for grouped inputs
- Skip link, `aria-current="page"` on the active nav link, descriptive `alt` text on every image

**CSS design and responsiveness**
- Mobile-first: base styles target 320px phones; breakpoints at 600px, 900px, 1200px and 1600px
- CSS Grid for page layouts and product grids; Flexbox for the header, buttons, forms and cards
- Custom properties for the full palette and font system; fluid type with `clamp()`
- Self-hosted fonts (Archivo Black, Inter, Space Mono), hover and focus states, and `prefers-reduced-motion` support

**JavaScript interactivity**
1. Hero slideshow with previous/next, dots and a pause button (home)
2. Dynamic product grid: built from `js/data.js`, filtered and sorted live, filters saved in the URL (shop)
3. Product page loaded from the URL (`?id=`), with size validation and add-to-cart
4. Shopping cart saved in `localStorage`: change quantity, remove items, live totals and a free-shipping message
5. Accordions (product details, FAQ)
6. Contact form validation: inline errors, focus on the first error, an order-number field that appears only when needed, and a live character counter
7. Mobile navigation menu (closes with Escape)
8. Newsletter email validation in the footer

**External libraries** (saved in `js/vendor` and `css/vendor` so the site works without a CDN)
- [Swiper](https://swiperjs.com/) 11: hero carousel and product photo gallery with thumbnails
- [GSAP](https://gsap.com/) 3 with ScrollTrigger: scroll reveals on Home and the Lookbook, including parallax
- Fonts from Google Fonts, self-hosted from the [@fontsource](https://fontsource.org/) packages (SIL Open Font License)

**Validation and accessibility**
- Checked with the W3C Nu HTML Checker (all 7 pages, plus `styles.css`): 0 errors, 0 warnings
- Checked with axe-core for WCAG 2.1 AA on every page and in every interactive state, at phone and desktop sizes: 0 violations
- Keyboard accessible throughout; visible focus outlines; form errors are announced to screen readers

## Folder structure

```
fera/
├── index.html, shop.html, product.html, lookbook.html, about.html, contact.html, cart.html
├── css/
│   ├── styles.css          main stylesheet (mobile-first)
│   └── vendor/             Swiper CSS
├── js/
│   ├── data.js             product catalog
│   ├── main.js             shared: menu, cart storage, accordions, newsletter
│   ├── home.js, shop.js, product.js, cart.js, contact.js, lookbook.js
│   └── vendor/             Swiper, GSAP, ScrollTrigger
├── fonts/                  self-hosted web fonts
└── images/                 product, hero and pattern artwork (WebP)
```

## Deploy to GitHub Pages

1. Sign in to GitHub and create a new **public** repository named `fera`.
2. On the repository page, click **uploading an existing file**. Drag in everything **inside** the `fera` folder (so `index.html` sits at the top level, not inside another folder), then click **Commit changes**.
3. Go to **Settings > Pages**. Under **Build and deployment**, set **Source** to **Deploy from a branch**, the branch to `main` and the folder to `/ (root)`, then click **Save**.
4. Wait 1 to 2 minutes, then refresh the page. Your live URL appears at the top: `https://YOUR-USERNAME.github.io/fera/`.
5. Paste that URL at the top of this README and in your submission.

## Validation screenshots (take these from the live URL)

- **W3C HTML:** go to https://validator.w3.org/nu/, choose **Check by address**, and paste each page's live URL (all 7). Screenshot each "No errors" result.
- **W3C CSS:** go to https://jigsaw.w3.org/css-validator/, choose **By URI**, and paste `https://YOUR-USERNAME.github.io/fera/css/styles.css`. Screenshot the result.
- **WAVE:** go to https://wave.webaim.org/, paste each page's live URL and screenshot the summary panel showing **0 Errors**. For the cart, add an item first so the full page is tested.

If the CSS validator shows **warnings** (not errors) for vendor prefixes like `-webkit-text-size-adjust`, that is expected and still counts as zero errors.

## 5-minute presentation outline

1. **The idea (30 s):** Fera, streetwear where every collection is one animal. Audience: young, urban, mobile-first shoppers.
2. **Design decisions (1 min):** The palette (Bone, Asphalt, Savanna ochre, Moss, Clay) comes from animal habitats and city streets. The fonts are Archivo Black for bold streetwear headings, Inter for readability and Space Mono for "product tag" prices. The design is mobile-first because the audience shops on phones.
3. **Live demo, phone size (1.5 min):** Open the hamburger menu. Swipe the hero carousel and show the pause button. Tap a collection to open the Shop already filtered, add a filter, and change the sort.
4. **Live demo, desktop (1 min):** On a product page, show the gallery thumbnails, try Add to cart without a size (error), then pick a size and add it. Open the Cart and change the quantity (the totals update). Scroll the Lookbook for the GSAP animations. Submit the empty contact form to show the inline errors.
5. **Under the hood (45 s):** Grid and Flexbox layouts, CSS variables, the cart in `localStorage`, Swiper and GSAP, and validation with 0 errors on W3C and WAVE.
6. **Wrap-up (15 s):** What you'd add next, for example real product photos or a working checkout.
