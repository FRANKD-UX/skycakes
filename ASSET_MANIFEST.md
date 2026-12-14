# Skycakes asset manifest

The concept artwork was originally reviewed in `~/Pictures/Sky cakes`; the starter-kit copy is also present locally under `public/Sky cakes/skycakes-starter-assets/`. The starter-kit README identifies the artwork as conceptual and the flavours as illustrative. The Facebook photography below is a separate source.

Runtime artwork is cropped to the alpha bounds and encoded as WebP with transparency. The large slice and sponge derivatives were downsampled. Images in the browser are separate layers; the homepage mockup is a local reference and is not used by the site.

| Source file | Source size | Source alpha | Runtime file and size | Purpose | Limitations |
| --- | ---: | --- | --- | --- | --- |
| `matilda-hero.png` | 1324 × 1188 | 0–255 | `matilda-hero.webp` · 1234 × 1100 | Hero slice | Standalone high-resolution concept |
| `chocolate-sponge.png` | 1774 × 887 | 0–255 | `chocolate-sponge.webp` · 1250 × 626 | Repeated hero sponge layers | Standalone high-resolution concept |
| `chocolate-pour.png` | 285 × 285 | 0–255 | `chocolate-pour.webp` · 277 × 280 | Hero pour above the stack | Small cutout with an open crop at its top |
| `ganache-layer-preview.png` | 265 × 64 | 0–255 | `ganache-layer-preview.webp` · 259 × 64 | Two hero filling layers | Low-resolution preview, capped at 245 CSS px |
| `chocolate-ribbon.png` | 376 × 110 | 0–255 | `chocolate-ribbon.webp` · 364 × 98 | Hero foreground flow | Small cutout, capped at 364 CSS px |
| `chocolate-curls.png` | 182 × 121 | 0–255 | `chocolate-curls.webp` · 170 × 109 | Hero foreground | Small cutout |
| `chocolate-pieces.png` | 181 × 130 | 0–255 | `chocolate-pieces.webp` · 169 × 118 | Hero foreground | Small cutout |
| `pink-ribbon.png` | 296 × 98 | 0–255 | `pink-ribbon.webp` · 284 × 86 | Variety box foreground and background, and decorative ribbon in the enquiry section | Small cutout, capped at 270 CSS px |
| `variety-box.png` | 335 × 340 | 0–255 | `variety-box.webp` · 325 × 330 | Variety feature and Sweet Drop | Small box cutout with slices, capped at 325 CSS px |
| `chocolate-slice.png` | 173 × 221 | 0–255 | `chocolate-slice.webp` · 161 × 209 | Illustrative assortment and Sweet Drop | Small cutout |
| `red-velvet-slice.png` | 170 × 219 | 0–255 | `red-velvet-slice.webp` · 158 × 207 | Illustrative assortment | Flavour and availability unconfirmed |
| `carrot-style-slice.png` | 172 × 219 | 0–255 | `carrot-style-slice.webp` · 160 × 207 | Illustrative assortment | Flavour and availability unconfirmed |
| `vanilla-slice.png` | 171 × 219 | 0–255 | `vanilla-slice.webp` · 159 × 207 | Illustrative assortment | Flavour and availability unconfirmed |
| `cookies-cream-style-slice.png` | 168 × 228 | 0–255 | `cookies-cream-style-slice.webp` · 156 × 216 | Illustrative assortment | Flavour and availability unconfirmed |
| `lemon-style-slice.png` | 165 × 212 | 0–255 | `lemon-style-slice.webp` · 153 × 200 | Illustrative assortment | Flavour and availability unconfirmed |
| `pink-bow-cake.png` | 213 × 241 | 0–255 | `pink-bow-cake.webp` · 201 × 229 | Retained Birthday concept, no longer displayed | Small cutout |
| `floral-cake.png` | 236 × 267 | 0–255 | `floral-cake.webp` · 228 × 255 | Floral gallery concept | Small cutout |
| `rainbow-cake.png` | 208 × 239 | 0–255 | `rainbow-cake.webp` · 196 × 227 | Retained Children’s concept, no longer displayed | Small cutout |
| `graduation-cake.png` | 205 × 219 | 0–255 | `graduation-cake.webp` · 193 × 207 | Retained Graduation concept, no longer displayed | Small cutout, sample writing on icing |
| `gold-milestone-cake.png` | 216 × 223 | 0–255 | `gold-milestone-cake.webp` · 204 × 210 | Retained Milestone concept, no longer displayed | Small cutout, sample topper |
| `cupcakes.png` | 236 × 204 | 0–255 | — | Reviewed, unused | Shows individual cupcakes. No tray artwork |
| `whole-chocolate-cake.png` | 369 × 311 | 0–255 | — | Reviewed, unused | Alternate whole-cake composition |
| `Decadent Chocolate Ganache Cake Slice.png` | 1324 × 1188 | 0–255 | — | Reviewed, unused | Byte-identical duplicate of matilda-hero.png |
| `Skycakes Sweet Atelier Homepage.png` | 1024 × 1536 | Opaque RGB | — | Visual reference only | Flattened light homepage with a dark Matilda feature and light variety band |
| `README.txt` | — | — | — | Starter-kit notes | Describes provenance and limitations |

`public/favicon.svg` uses a 64 × 64 vector viewBox and was created for the project. Playfair Display and Montserrat are served locally by the Fontsource packages.

The WhatsApp number appears in the supplied homepage mockup and the local Skycakes TikTok profile screenshot from 14 December 2026. The screenshot also shows the TikTok handle `@skycakes0`.

## Dessert tray

The supplied source is `public/Sky cakes/skycakes-starter-assets/Decadent Assorted Dessert Tray.png`, a 1774 × 887 RGBA PNG. The original stays at that path. The Sweet Drop uses `public/art/dessert-tray.webp`, a 384 × 192 WebP at 33,426 bytes with alpha values from 0 to 255. It retains the source’s 2:1 aspect ratio and serves as concept imagery for the sample menu.

## Authentic Facebook photography

The local source is `public/Sky cakes/facebook/`. Each of its 21 photographs was reviewed individually. The starter-assets folder contains byte-for-byte copies of the same JPEGs. Both sets of originals are preserved. **Permission to reuse Facebook photographs on this website must be confirmed before public deployment.** The requester confirmed permission for this selection before deployment. The originals are local source material; the website references only the reviewed WebP derivatives in `public/art/portfolio/`.

Derivatives were checked for EXIF orientation, converted to sRGB where a source profile was present, and resized without upscaling or cropping. No manual exposure changes, retouching, generative edits or alterations to cake decorations were needed. Celebration tiles use 440 px files. The portfolio uses responsive 440 px thumbnails and versions up to 1280 px on the long edge for high-density displays and the lightbox.

| Source filename | Source dimensions and bytes | WebP filename, dimensions and bytes | Website placement |
| --- | --- | --- | --- |
| `469414172_122148843158298893_8792124256567689517_n.jpg` | 1454 × 2048 · 287,440 B | `graduation-cap-cake.webp` 440 × 620 · 53,020 B | Celebration: Graduation |
| `474631687_122155356680298893_2546570214059962350_n.jpg` | 1536 × 2048 · 249,396 B | `gold-crown-birthday-cake.webp` 440 × 587 · 30,608 B | Celebration: Birthday |
| `474620443_122155270838298893_4606129095100920880_n.jpg` | 1376 × 2048 · 124,710 B | `pink-ballet-birthday-cake.webp` 440 × 655 · 19,816 B | Celebration: Children’s |
| `474671197_122155356782298893_4577392976685958791_n.jpg` | 1536 × 2048 · 350,771 B | `black-and-silver-21st-cake.webp` 440 × 587 · 45,586 B | Celebration: Milestone |
| `621806192_122196546668298893_8248664358895461793_n.jpg` | 1608 × 2048 · 496,028 B | `chocolate-berry-layer-cake.webp` 1005 × 1280 · 251,246 B; `chocolate-berry-layer-cake-440.webp` 440 × 560 · 62,700 B | Portfolio: featured |
| `474841386_122155299740298893_778750476002940815_n.jpg` | 2048 × 1818 · 393,133 B | `assorted-topped-cupcakes.webp` 1280 × 1136 · 214,020 B; `assorted-topped-cupcakes-440.webp` 440 × 391 · 42,808 B | Portfolio: featured |
| `630988020_122197581122298893_5696721416558360945_n.jpg` | 1536 × 2048 · 143,168 B | `ivory-and-gold-baby-shower-cake.webp` 960 × 1280 · 52,492 B; `ivory-and-gold-baby-shower-cake-440.webp` 440 × 587 · 16,892 B | Portfolio: featured |
| `470465573_122150124266298893_6447166375833965673_n.jpg` | 720 × 960 · 78,072 B | `blue-sonic-theme-cake.webp` 720 × 960 · 74,408 B; `blue-sonic-theme-cake-440.webp` 440 × 587 · 39,198 B | Portfolio: featured |
| `490940455_122166058922298893_4618673874248069569_n.jpg` | 1536 × 2048 · 266,184 B | `golden-layer-cake-and-slice.webp` 960 × 1280 · 108,658 B; `golden-layer-cake-and-slice-440.webp` 440 × 587 · 31,446 B | Portfolio: featured |
| `549832250_122184252380298893_5779171101276512446_n.jpg` | 1536 × 2048 · 242,389 B | `layered-dessert-cups.webp` 960 × 1280 · 92,136 B; `layered-dessert-cups-440.webp` 440 × 587 · 32,042 B | Portfolio: featured |
| `472135708_122152632692298893_4085801174897383927_n.jpg` | 1536 × 2048 · 366,319 B | `black-and-gold-40th-cake-and-cupcakes.webp` 960 × 1280 · 192,604 B; `black-and-gold-40th-cake-and-cupcakes-440.webp` 440 × 587 · 55,394 B | Portfolio: expanded |
| `474092853_122155360310298893_4063499066701199031_n.jpg` | 1536 × 2048 · 142,453 B | `mickey-theme-birthday-cake.webp` 960 × 1280 · 58,660 B; `mickey-theme-birthday-cake-440.webp` 440 × 587 · 19,222 B | Portfolio: expanded |
| `474115734_122154850268298893_3585977103833280374_n.jpg` | 1910 × 2048 · 271,133 B | `themed-celebration-cake-collection.webp` 1194 × 1280 · 126,212 B; `themed-celebration-cake-collection-440.webp` 440 × 472 · 26,164 B | Portfolio: expanded |
| `474992164_122155356590298893_4866078379143914874_n.jpg` | 1536 × 2048 · 210,082 B | `pink-and-blue-ice-princess-cake.webp` 960 × 1280 · 99,508 B; `pink-and-blue-ice-princess-cake-440.webp` 440 × 587 · 26,982 B | Portfolio: expanded |
| `475522592_122156087126298893_1054992112216946313_n.jpg` | 1536 × 2048 · 262,252 B | `drizzled-celebration-cupcakes.webp` 960 × 1280 · 132,740 B; `drizzled-celebration-cupcakes-440.webp` 440 × 587 · 45,046 B | Portfolio: expanded |
| `489994307_122165440556298893_8959907882393265036_n.jpg` | 1536 × 2048 · 135,052 B | `rainbow-10th-birthday-cake.webp` 960 × 1280 · 49,526 B; `rainbow-10th-birthday-cake-440.webp` 440 × 587 · 16,088 B | Portfolio: expanded |
| `490581355_122165441048298893_4601846188432742352_n.jpg` | 884 × 1280 · 61,941 B | `pastel-rainbow-first-birthday-cake.webp` 884 × 1280 · 45,108 B; `pastel-rainbow-first-birthday-cake-440.webp` 440 × 637 · 15,386 B | Portfolio: expanded |
| `550100991_122184260102298893_1492383266454302262_n.jpg` | 1152 × 2048 · 170,723 B | `lilac-butterfly-birthday-cake.webp` 720 × 1280 · 71,244 B; `lilac-butterfly-birthday-cake-440.webp` 440 × 782 · 30,604 B | Portfolio: expanded |
| `469417091_122148843218298893_1476458261074360577_n.jpg` | 2048 × 1504 · 313,720 B | — | Blue lettered cupcakes; message unsuitable for the gallery |
| `474805689_122155356368298893_803834741906232361_n.jpg` | 1152 × 2048 · 107,456 B | — | Unicorn birthday cake in a letterboxed image; cleaner children’s photographs selected |
| `491936078_122166059000298893_8605008902107964102_n.jpg` | 1536 × 2048 · 354,702 B | — | Second close-up of the featured golden layer cake; excluded to avoid repetition |

The 18 selected JPEGs total 4,251,246 bytes. All 32 WebP renditions total 2,177,564 bytes (49% smaller), including both sizes for every lightbox photo. The six featured thumbnails total 225,086 bytes before lazy loading is taken into account.

No suitable Floral photograph or confirmed replacement for an existing Sweet Drop item was present. Cupcake and dessert cup photos appear as portfolio examples. The animated Matilda hero, chocolate layers and decorations, variety box and slices, pink ribbons, and existing Sweet Drop thumbnails remain concept artwork.

## Social marks

The SVG paths are served locally as masks that inherit each link’s text colour. Footer masks use 28 × 28 px; compact WhatsApp enquiry links and the Facebook portfolio link use 16 × 16 px.

- `src/icons/whatsapp.svg` uses the 720 × 720 digital glyph from Meta’s WhatsApp logo pack. [Meta Brand Resource Centre](https://www.meta.com/en-gb/brand/resources/whatsapp/whatsapp-brand/)
- `src/icons/facebook.svg` uses [Facebook F from Font Awesome Free 6.7.2](https://fontawesome.com/icons/facebook-f?f=brands&s=solid), licensed CC BY 4.0.
- `src/icons/tiktok.svg` isolates the monochrome note path from `Button_Black.svg` in TikTok’s developer logo pack, in a square viewBox. [TikTok developer asset pack](https://developers.tiktok.com/docs/en/getting-started-design-guidelines#download-brand-assets)
