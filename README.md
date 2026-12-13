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

## External libraries

- **[Swiper](https://swiperjs.com/) 11**: hero carousel on Home and the product photo gallery with thumbnails
- **[GSAP](https://gsap.com/) 3 with ScrollTrigger**: scroll reveal animations on Home and the Lookbook, including a parallax effect
- **Google Fonts** (Archivo Black, Inter, Space Mono), self-hosted from the [@fontsource](https://fontsource.org/) packages under the SIL Open Font License

The library files are included in the project, so the site doesn't depend on a CDN.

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
| Scripts | `main.js` (shared: menu, cart storage, accordions, newsletter), `data.js` (product catalog), `home.js`, `shop.js`, `product.js`, `cart.js`, `contact.js`, `lookbook.js` |
| Libraries | `swiper-bundle.min.js`, `gsap.min.js`, `ScrollTrigger.min.js` |
| Fonts | `.woff2` files for Archivo Black, Inter and Space Mono, plus `LICENSE-fonts-OFL.txt` |
| Images | Product photos (`*-1.webp`, `*-2.webp`, `*-3.webp`, plus `-sm` thumbnails), hero banners (`hero-*.webp`), print patterns (`cheetah.webp`, `polar.webp`, `wolf.webp`, `snake.webp`) and `favicon.svg` |

Products are not for sale; Fera is a student project.
