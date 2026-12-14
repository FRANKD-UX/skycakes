export const art = (name: string) => `${import.meta.env.BASE_URL}art/${name}.webp`

export const business = {
  location: 'Cosmo City, Johannesburg',
  phone: '+27 62 036 1496',
  whatsapp: '27620361496',
  facebook: 'https://web.facebook.com/profile.php?id=61558966795815',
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
  { title: 'Birthday', image: 'portfolio/gold-crown-birthday-cake', width: 440, height: 587, photo: true },
  { title: 'Floral', image: 'floral-cake', width: 228, height: 255, photo: false },
  { title: 'Children’s', image: 'portfolio/pink-ballet-birthday-cake', width: 440, height: 655, photo: true },
  { title: 'Graduation', image: 'portfolio/graduation-cap-cake', width: 440, height: 620, photo: true },
  { title: 'Milestone', image: 'portfolio/black-and-silver-21st-cake', width: 440, height: 587, photo: true },
]

export const sweetDrop = [
  { title: 'Matilda chocolate slices', description: 'Layers of chocolate sponge and glossy ganache.', image: 'chocolate-slice' },
  { title: 'Variety boxes', description: 'Six assorted slices to share.', image: 'variety-box' },
  { title: 'Dessert trays', description: 'Ask about flavours and serving options for your gathering.', image: 'dessert-tray' },
]

export function whatsappUrl(message: string) {
  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`
}
