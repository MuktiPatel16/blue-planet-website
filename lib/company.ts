
export const company = {
  name: 'Blue Planet International Pvt. Ltd.',
  shortName: 'Blue Planet International',
  address:
    'Malav-Kalol Road, Malav Kalol, Panchamahal, Gujarat, India - 389310',
  region: 'Panchamahal, Gujarat · India',
  postalAddress: {
    streetAddress: 'Malav-Kalol Road, Malav Kalol',
    addressLocality: 'Panchamahal',
    addressRegion: 'Gujarat',
    postalCode: '389310',
    addressCountry: 'IN',
  },
  mapsUrl:
    'https://maps.google.com/?q=Malav-Kalol+Road,+Malav+Kalol,+Panchamahal,+Gujarat,+India+389310',
  phone: '+91 9537148007',
  phoneHref: 'tel:+919537148007',
  email: 'info@blueplanetintl.com',
  emailHref: 'mailto:info@blueplanetintl.com',
  whatsapp: '919537148007',
  whatsappUrl: 'https://wa.me/919537148007',
  domain: 'https://www.blueplanetintl.com',
  tagline: 'Connecting Harvests to the World.',
} as const

export const navigation = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Products', href: '/products' },
  { label: 'Global Presence', href: '/global-presence' },
  { label: 'Infrastructure', href: '/infrastructure' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact Us', href: '/contact' },
  { label: 'Request a Quote', href: '/request-quote' },
] as const
