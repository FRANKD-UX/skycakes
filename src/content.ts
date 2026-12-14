export const art = (name: string) => `${import.meta.env.BASE_URL}art/${name}.webp`

export const business = {
  location: 'Cosmo City, Johannesburg',
  phone: '+27 62 036 1496',
  whatsapp: '27620361496',
  tiktok: 'https://www.tiktok.com/@skycakes0',
}

export const navigation = [
  { title: 'Home', href: '#home' },
  { title: 'Our Cakes', href: '#celebration' },
  { title: 'Sweet Drop', href: '#sweet-drop' },
  { title: 'Contact', href: '#contact' },
]

export const boxPrice = 'R250'
export const flavours = [
  { title: 'Chocolate', image: 'chocolate-slice' },
  { title: 'Red velvet', image: 'red-velvet-slice' },
  { title: 'Cookies & cream', image: 'cookies-cream-style-slice' },
  { title: 'Carrot-style', image: 'carrot-style-slice' },
  { title: 'Vanilla', image: 'vanilla-slice' },
  { title: 'Lemon-style', image: 'lemon-style-slice' },
]

export const occasions = [
  { title: 'Birthday', image: 'pink-bow-cake' },
  { title: 'Floral', image: 'floral-cake' },
  { title: 'Children’s', image: 'rainbow-cake' },
  { title: 'Graduation', image: 'graduation-cake' },
  { title: 'Milestone', image: 'gold-milestone-cake' },
]

export const sweetDrop = [
  { title: 'Matilda chocolate slices', description: 'Layers of chocolate sponge and glossy ganache.', image: 'chocolate-slice' },
  { title: 'Variety boxes', description: 'Six assorted slices to share.', image: 'variety-box' },
  { title: 'Dessert trays', description: 'Ask about flavours and serving options for your gathering.', image: 'dessert-tray' },
]

export function whatsappUrl(message: string) {
  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`
}
