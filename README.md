# Skycakes · Website 001/100

**100 Websites Challenge — Project 001 | V1 delivered**

[Live website](https://frankd-ux.github.io/skycakes/) · [Asset manifest](ASSET_MANIFEST.md) · [Remaining asset requests](ASSET_REQUESTS.md)

Skycakes is a responsive, single-page bakery website for a custom cake and dessert business in Cosmo City, Johannesburg, South Africa. It combines cinematic product artwork, authentic bakery photography and a WhatsApp-based enquiry journey.

The objective was to create a distinctive digital storefront that showcases the baker's craftsmanship and makes it easy to enquire about a cake, without introducing the complexity of an online checkout or a backend.

![Skycakes V1 desktop design, captured during the initial visual polish](screenshots/v1-polish/after/desktop.jpg)

*Development-stage screenshot from the initial V1 polish. The live site includes subsequent refinements and the authentic photography portfolio.*

## Project scope

- Responsive, mobile-friendly landing page with six content sections.
- Premium bakery visual identity and custom layered product animations.
- Celebration cake categories linked to a preselected enquiry form.
- Authentic photography portfolio with an expandable gallery and lightbox.
- Sample dessert menu and direct WhatsApp product enquiries.
- Business location and WhatsApp, Facebook and TikTok links in the footer.
- Static deployment through GitHub Actions and GitHub Pages.

## Design direction

The site uses warm cream, burgundy, peach and chocolate-brown tones, paired with Playfair Display headings and Montserrat supporting text. The approved homepage structure was preserved throughout the refinements rather than repeatedly redesigned.

Separate transparent product cutouts create depth through layering, shadows and motion. Real bakery photographs complement the concept artwork and demonstrate the baker's actual work. Decorative diagonal arrows were removed, and contact details were moved from the header utility bar into the footer to simplify the navigation.

## What was built

| Section | Implementation |
| --- | --- |
| Navigation | Single cream header, wordmark, responsive menu and a prominent custom cake CTA. |
| Meet Matilda | Chocolate-themed hero with an exploded cake stack, chocolate pour, ganache layers, finished slice, pointer parallax and floating animation. |
| Six slices of happiness | Variety box on a warm cream backdrop, foreground and background ribbons, six aligned flavour illustrations and coordinated scroll reveal. |
| The art of celebration | Five occasion categories with consistent framing and links that preselect the corresponding occasion in the enquiry form. Four categories use real photographs; Floral retains labelled concept artwork. |
| Made with love. Made for you. | Six featured portfolio photographs and eight additional expandable photographs, plus a keyboard-accessible lightbox and Facebook CTA. |
| The Sweet Drop | Three menu items: Matilda chocolate slices, variety boxes and dessert trays. Consistent thumbnails and WhatsApp links; menu remains illustrative. |
| Design your cake | Client-side form collecting name, occasion, optional event date, servings and cake ideas, with validation and a prepared WhatsApp message. |
| Footer | Consolidated business location, navigation and social links. WhatsApp, Facebook and TikTok use locally served monochrome brand icons at 28 px with touch-friendly targets. |

## Development milestones

The project was developed through incremental refinements, local preview review and approved changes published to the main branch.

| Stage | Work completed | Evidence |
| --- | --- | --- |
| Initial V1 polish | Refined colour palette, navigation, buttons, hero lighting, spacing and responsive behaviour. | [Commit fd7b47e](https://github.com/FRANKD-UX/skycakes/commit/fd7b47e) |
| Matilda alignment | Established a shared centre axis, consistent sponge geometry, matched ganache diameter and unified floating motion. | [Commit 3dd38f7](https://github.com/FRANKD-UX/skycakes/commit/3dd38f7) |
| Variety box | Balanced product placement, ribbons, contact shadows, slice alignment and scroll animation. | [Commit 085dcb8](https://github.com/FRANKD-UX/skycakes/commit/085dcb8) |
| Celebration and UI polish | Refined framing, labels and hover interactions; removed decorative diagonal arrows and added social brand icons. | [Final section implementation](src/App.tsx) |
| Sweet Drop | Added the missing transparent dessert tray thumbnail and aligned the three menu rows. | [Commit fba3d2a](https://github.com/FRANKD-UX/skycakes/commit/fba3d2a) |
| Enquiry and footer | Refined form controls, prevented result-area layout shifts and removed the header contact bar. | [Final section implementation](src/App.tsx) |
| Authentic photography | Reviewed and optimised Facebook photographs, added an expandable portfolio and lightbox, and integrated Facebook with larger footer social icons. | [Commit e7e335a](https://github.com/FRANKD-UX/skycakes/commit/e7e335a) |

## Technical architecture

| Layer | Technology |
| --- | --- |
| Frontend | React, TypeScript |
| Build and tooling | Vite, npm |
| Styling | Custom CSS, responsive layouts |
| Motion | GSAP and ScrollTrigger |
| Typography | Locally served Fontsource Playfair Display and Montserrat |
| Icons | Lucide React and local social brand SVG masks |
| Images | Transparent WebP cutouts and responsive portfolio WebP photographs |
| Testing | Playwright with Google Chrome |
| Hosting | GitHub Pages, automated with GitHub Actions |

The application is intentionally frontend-only. Product and business information are maintained in typed content modules rather than a database or CMS. Enquiry messages are encoded into a `wa.me` link; the visitor opens WhatsApp, reviews the message and sends it themselves. The site does not process payments, submit orders to a backend or automatically send messages.

### Key files

| File or directory | Responsibility |
| --- | --- |
| `src/App.tsx` | Navigation, homepage sections, enquiry form and footer |
| `src/Portfolio.tsx` | Expandable photography grid and native dialog lightbox |
| `src/content.ts` | Business contact information, navigation, product data and asset URL helper |
| `src/portfolio-content.ts` | Portfolio image metadata, titles and alternative text |
| `src/motion.ts` | GSAP animations and reduced-motion handling |
| `src/styles.css` | Design tokens, styling and responsive layouts |
| `src/icons/` | Locally served social brand icons |
| `public/art/` | Optimised runtime concept artwork |
| `public/art/portfolio/` | Optimised authentic photographs |
| `tests/` | Playwright functional and responsive coverage |
| `screenshots/` | Development-stage visual evidence |
| [ASSET_MANIFEST.md](ASSET_MANIFEST.md) | Asset inventory, provenance, dimensions, sizes and icon sources |
| [ASSET_REQUESTS.md](ASSET_REQUESTS.md) | Outstanding content and artwork requirements |

## Photography and asset optimisation

Twenty-one supplied Facebook photographs were reviewed, with eighteen selected for the final site: four celebration category photographs and fourteen portfolio photographs. Source photographs were preserved locally; WebP derivatives were resized without upscaling, with orientation and colour-profile handling as needed.

| Metric | Result |
| --- | ---: |
| Supplied photographs reviewed | 21 |
| Selected authentic photographs | 18 |
| WebP renditions (including responsive versions) | 32 |
| Selected source JPEGs | 4,251,246 bytes |
| All WebP renditions | 2,177,564 bytes |
| Reduction in total selected photography size | Approximately 49% |
| Six featured thumbnails | 225,086 bytes |
| Dessert tray runtime WebP | 33,426 bytes |

The portfolio uses 440 px thumbnails and larger renditions up to 1280 px on the long edge, with responsive image selection, explicit dimensions and lazy loading. Concept cutouts retain transparency for layered compositions.

The asset manifest records that reuse permission was confirmed for the current Facebook photo selection. Obtain permission before publishing additional photographs. Authentic portfolio images must not be presented as confirmed products unless their relationship to the menu is verified.

## Accessibility, performance and customer experience

- Semantic sections, headings, labelled inputs and skip-to-content link.
- Keyboard-operable mobile navigation and photo lightbox, including Escape, previous/next controls and focus restoration.
- Reduced-motion support for GSAP animations.
- Responsive photography, lazy loading and explicit image dimensions to limit layout shifts.
- Local fonts and icon assets; no embedded social feeds.
- Visible focus states and minimum 44 px social and lightbox interaction targets.
- Native form validation and URL-encoded WhatsApp enquiries; stale prepared links are cleared when form values change.
- Relative asset URLs compatible with deployment under the GitHub Pages repository path.

## Run locally

Install dependencies and start the development server:

```sh
npm ci
npm run dev -- --host 127.0.0.1
```

Build and preview the production bundle:

```sh
npm run build
npm run preview -- --host 127.0.0.1 --port 4173
```

Open http://127.0.0.1:4173/ when the preview is running.

## Testing and verification

```sh
npm run build
npm test
```

The production build performs TypeScript checking before Vite bundling. Playwright uses installed Google Chrome and starts a loopback preview on port 4173 when one is not already running.

The automated suite covers:

- Desktop and mobile layout, image decoding, console errors and horizontal overflow.
- Responsive behaviour at widths from 320 to 1920 px.
- Mobile navigation, occasion preselection and custom enquiry validation.
- WhatsApp destination and message encoding.
- Pointer parallax and reduced-motion behaviour.
- Portfolio expansion from six to fourteen photographs, responsive image renditions and layout stability.
- Lightbox keyboard navigation, focus restoration, scroll locking and touch-sized controls.
- Social link destinations, external-link attributes and icon sizing.

Development-stage build and browser checks were reported successful during the approved refinements. The deployment of application commit [e7e335a](https://github.com/FRANKD-UX/skycakes/commit/e7e335a) completed successfully on GitHub Actions. These are implementation and regression checks, not a formal accessibility certification or an independently measured Lighthouse score.

## Visual evidence

The following captures document the evolution of the website; they are not all from the final portfolio release.

### Initial V1 polish

| Viewport | Before | After |
| --- | --- | --- |
| Desktop (1440 × 1000) | [Before](screenshots/v1-polish/before/desktop.jpg) | [After](screenshots/v1-polish/after/desktop.jpg) |
| Tablet (768 × 1024) | [Before](screenshots/v1-polish/before/tablet.jpg) | [After](screenshots/v1-polish/after/tablet.jpg) |
| Mobile (390 × 844) | [Before](screenshots/v1-polish/before/mobile.jpg) | [After](screenshots/v1-polish/after/mobile.jpg) |

### Targeted product refinements

| Component | Before | After |
| --- | --- | --- |
| Matilda stack | [Before](screenshots/matilda-alignment/stack-before.jpg) | [After](screenshots/matilda-alignment/stack-after.jpg) |
| Variety box | [Before](screenshots/variety-refinement/box-before.jpg) | [After](screenshots/variety-refinement/box-after.jpg) |
| Six-slice assortment | [Before](screenshots/variety-refinement/slices-before.jpg) | [After](screenshots/variety-refinement/slices-after.jpg) |
| Sweet Drop menu | [Before](screenshots/sweet-drop/menu-before.jpg) | [After](screenshots/sweet-drop/menu-after.jpg) |

## Deployment and maintenance

Pushing to `main` builds the site and publishes `dist/` through the GitHub Pages workflow. Vite emits relative asset URLs so the site works under the repository path.

- Update product details and contact links in `src/content.ts`.
- Update portfolio captions and image sizes in `src/portfolio-content.ts`.
- Preserve the untracked local source folder `public/Sky cakes/`; the site references reviewed WebP derivatives.
- Document new assets in the manifest and obtain reuse permission before publishing.
- Run the production build and regression tests before approving future changes.

## V1 status and future work

V1 is delivered as a static bakery storefront with an operational enquiry journey and an authentic portfolio. Remaining items are primarily business-content and artwork improvements rather than missing core website features.

- Confirm the R250 reference variety-box price, rotating flavours and dessert tray availability.
- Obtain confirmed product photographs for Matilda, the variety box and the Sweet Drop menu.
- Replace the remaining Floral concept illustration with an approved photograph.
- Consider higher-resolution transparent chocolate and packaging artwork if more detailed product animations are required.
- Obtain a master vector wordmark if available.

The current concept disclosures remain intentional. See [ASSET_REQUESTS.md](ASSET_REQUESTS.md) for the detailed list.

---

**100 Websites Challenge · 001/100 — Skycakes**

A project in designing and delivering distinctive, responsive websites with a clear business purpose, iterative visual approval, optimised assets, automated regression coverage and a reproducible deployment workflow.
