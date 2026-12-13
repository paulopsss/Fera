# Fera: animal-inspired streetwear website

**Live site:** https://paulopsss.github.io/Fera/
**Repository:** https://github.com/paulopsss/Fera

Fera is a small-business website for a streetwear brand where every collection is built around one animal: cheetah, polar bear, wolf and snake. The site is aimed at young, urban shoppers who browse mostly on their phones, so it was designed mobile-first.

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

Every page shares the same header navigation (a hamburger menu on phones) and the same footer.

## HTML structure and semantics

- Semantic landmarks on every page: `header`, `nav` (main, footer and breadcrumb), `main`, `section`, `article`, `aside`, `footer`
- One `h1` per page and a logical heading order
- `figure`/`figcaption`, `dl` for stats and order totals, and `fieldset`/`legend` for grouped form inputs
- A skip link, `aria-current="page"` on the active nav link, and descriptive `alt` text on every image

## CSS design and responsiveness

- Mobile-first: base styles target 320px phones, with breakpoints at 600px, 900px, 1200px and 1600px; tested from 320px to 1920px
- CSS Grid for page layouts and product grids; Flexbox for the header, buttons, forms and cards
- Custom properties (CSS variables) for the full color palette and font system; fluid type sizes with `clamp()`
- **Palette:** Bone `#F4EFE6`, Asphalt `#1C1B19`, Savanna ochre `#D99A2B`, Moss `#4A5D3A`, Clay `#A3472A`, Stone `#8A857C`, taken from animal habitats and city streets
- **Fonts:** Archivo Black (headings), Inter (body text) and Space Mono (prices and tags), self-hosted
- Hover and focus states on every control, and support for `prefers-reduced-motion`

## JavaScript interactivity

1. **Hero slideshow** with previous/next buttons, dots and a pause button (Home)
2. **Dynamic product grid** built from `data.js`, filtered and sorted live, with filters saved in the URL (Shop)
3. **Product page** loaded from the URL (`?id=`), with a swipeable photo gallery, size validation and add-to-cart
4. **Shopping cart** saved in `localStorage`: change quantities, remove items, live totals and a free-shipping message
5. **Accordions** for product details and the FAQ
6. **Contact form validation**: inline error messages, focus moves to the first error, an order-number field that appears only when needed, and a live character counter
7. **Mobile navigation menu** that closes with the Escape key
8. **Newsletter email validation** in the footer
9. **Dark mode toggle** in the header, saved between visits (Week 15)

## External libraries

- **[Swiper](https://swiperjs.com/) 11**: hero carousel on Home and the product photo gallery with thumbnails
- **[GSAP](https://gsap.com/) 3 with ScrollTrigger**: scroll animations on the Lookbook, including a parallax effect
- **Google Fonts** (Archivo Black, Inter, Space Mono), self-hosted from the [@fontsource](https://fontsource.org/) packages under the SIL Open Font License

The library files are included in the project, so the site doesn't depend on a CDN.

## Production optimizations (Week 14)

- **Images:** all artwork served as WebP (1.4 MB total instead of 6.1 MB as PNG), with 400px thumbnails for product cards and `width`/`height` on every image
- **Meta tags:** a unique title and meta description on every page, canonical URLs, Open Graph and Twitter card tags with a 1200 × 630 share image (`og-image.jpg`)
- **Favicon:** `favicon.svg`, `favicon-32.png` and `apple-touch-icon.png`
- **Print stylesheet:** an `@media print` block at the end of `styles.css` hides navigation, buttons and forms, prints black on white, opens accordions and keeps cards from splitting across pages
- **Crawling:** `robots.txt` and `sitemap.xml`; the cart page is `noindex`

## Week 15: animations, theming and performance

| Requirement | What I did | Where |
| --- | --- | --- |
| 3+ CSS transitions | **Buttons** lift and cast a shadow on hover. **Links** get an underline that grows from left to right. **Cards** (products, collections, values, stats) lift with `transform: translateY(-6px)` plus a larger `box-shadow`. Colors also fade smoothly when the theme changes. | `styles.css`, section 18 |
| 1+ keyframe animation | Four `@keyframes`: `hero-rise` (hero text animation, replays on every slide), `fade-up` (fade-in on scroll, started by an IntersectionObserver in `home.js`), `bounce` (bouncing scroll-down arrow in the hero) and `spin-in` (the theme toggle icon). | `styles.css`, section 18; `home.js` |
| CSS custom properties | All colors, the spacing scale (`--space-1` to `--space-8`), radii, shadows and fonts are variables in `:root`. Changing 4 root variables re-themes the whole site (see `theme-demo-root-variables.png`). | `styles.css`, sections 1 and 1b |
| Dark mode toggle | The moon/sun button in the header sets `data-theme="dark"` on `<html>`, and `[data-theme="dark"]` overrides about 15 root variables. The choice is saved in `localStorage`, follows the system setting on a first visit, and is applied before the page paints so it never flashes. Both themes pass WCAG AA contrast. | `styles.css` 1b; `main.js`; inline script in each page's `<head>` |
| PageSpeed 80+ on mobile | Performance work: preloaded the hero image and main fonts, loaded Swiper on Home only after the page finishes loading, replaced GSAP on Home with a CSS keyframe, and fixed a layout shift caused by the menu flashing open before JavaScript ran. Mobile Lighthouse scores: 88 to 98 on all 7 pages. | all pages |

Reduced motion is respected: with "reduce motion" turned on in the system settings, animations and the slideshow autoplay are switched off.

## Validation and accessibility results

| Check | Tool | Result |
| --- | --- | --- |
| HTML (all 7 pages) | W3C Nu HTML Checker | No errors or warnings |
| CSS (`styles.css`) | W3C CSS Validator, CSS level 3 + SVG | No errors found |
| Accessibility (all 7 pages) | WAVE by WebAIM | 0 errors, 0 contrast errors |

Screenshots of every result are in the `Validation screenshots` folder of the submission.

## Files

All files sit at the top level of the project.

| Type | Files |
| --- | --- |
| Pages | `index.html`, `shop.html`, `product.html`, `lookbook.html`, `about.html`, `contact.html`, `cart.html` |
| Styles | `styles.css` (main stylesheet), `swiper-bundle.min.css` (library) |
| Scripts | `main.js` (shared: menu, cart storage, accordions, newsletter, dark mode), `data.js` (product catalog), `home.js`, `shop.js`, `product.js`, `cart.js`, `contact.js`, `lookbook.js` |
| Libraries | `swiper-bundle.min.js`, `gsap.min.js`, `ScrollTrigger.min.js` |
| Fonts | `.woff2` files for Archivo Black, Inter and Space Mono, plus `LICENSE-fonts-OFL.txt` |
| Images | Product photos (`*-1.webp`, `*-2.webp`, `*-3.webp`, plus `-sm` thumbnails), hero banners (`hero-*.webp`), print patterns (`cheetah.webp`, `polar.webp`, `wolf.webp`, `snake.webp`) and `favicon.svg` |

Products are not for sale; Fera is a student project.
