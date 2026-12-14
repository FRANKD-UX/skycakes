# Skycakes asset manifest

Source folder is `~/Pictures/Sky cakes`. Every PNG was opened for visual review and checked with Pillow for dimensions and alpha extrema. Every individual cutout had both fully transparent and fully opaque pixels. The homepage mockup was opaque. The starter-kit README identifies the supplied artwork as conceptual and the flavours as illustrative.

Runtime artwork is cropped to the alpha bounds and encoded as WebP with transparency. The large slice and sponge derivatives were downsampled. Images in the browser are separate layers, and the homepage mockup stays outside the public directory.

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
| `pink-bow-cake.png` | 213 × 241 | 0–255 | `pink-bow-cake.webp` · 201 × 229 | Birthday gallery concept | Small cutout |
| `floral-cake.png` | 236 × 267 | 0–255 | `floral-cake.webp` · 228 × 255 | Floral gallery concept | Small cutout |
| `rainbow-cake.png` | 208 × 239 | 0–255 | `rainbow-cake.webp` · 196 × 227 | Children’s gallery concept | Small cutout |
| `graduation-cake.png` | 205 × 219 | 0–255 | `graduation-cake.webp` · 193 × 207 | Graduation gallery concept | Small cutout, sample writing on icing |
| `gold-milestone-cake.png` | 216 × 223 | 0–255 | `gold-milestone-cake.webp` · 204 × 210 | Milestone gallery concept | Small cutout, sample topper |
| `cupcakes.png` | 236 × 204 | 0–255 | — | Reviewed, unused | Shows individual cupcakes. No tray artwork |
| `whole-chocolate-cake.png` | 369 × 311 | 0–255 | — | Reviewed, unused | Alternate whole-cake composition |
| `Decadent Chocolate Ganache Cake Slice.png` | 1324 × 1188 | 0–255 | — | Reviewed, unused | Byte-identical duplicate of matilda-hero.png |
| `Skycakes Sweet Atelier Homepage.png` | 1024 × 1536 | Opaque RGB | — | Visual reference only | Flattened light homepage with a dark Matilda feature and light variety band |
| `README.txt` | — | — | — | Starter-kit notes | Describes provenance and limitations |

`public/favicon.svg` uses a 64 × 64 vector viewBox and was created for the project. Playfair Display and Montserrat are served locally by the Fontsource packages.

The WhatsApp number appears in the supplied homepage mockup and the local Skycakes TikTok profile screenshot from 14 December 2026. The screenshot also shows the TikTok handle `@skycakes0`.

## Dessert tray

The supplied source is `public/Sky cakes/skycakes-starter-assets/Decadent Assorted Dessert Tray.png`, a 1774 × 887 RGBA PNG. The original stays at that path. The Sweet Drop uses `public/art/dessert-tray.webp`, a 384 × 192 WebP at 33,426 bytes with alpha values from 0 to 255. It retains the source’s 2:1 aspect ratio and serves as concept imagery for the sample menu.

## Social marks

The SVG paths are served locally as 16 px masks that inherit each link’s text colour.

- `src/icons/whatsapp.svg` uses the 720 × 720 digital glyph from Meta’s WhatsApp logo pack. [Meta Brand Resource Centre](https://www.meta.com/en-gb/brand/resources/whatsapp/whatsapp-brand/)
- `src/icons/tiktok.svg` isolates the monochrome note path from `Button_Black.svg` in TikTok’s developer logo pack, in a square viewBox. [TikTok developer asset pack](https://developers.tiktok.com/docs/en/getting-started-design-guidelines#download-brand-assets)
