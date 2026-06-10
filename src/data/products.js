/**
 * HM Decor — Product catalogue data
 * 12 products across 4 categories (3 each)
 */

const products = [
  /* ---- Mirrors ---- */
  {
    id: 1,
    name: 'Classic Mandala Mirror',
    category: 'Mirrors',
    shortDesc: 'Intricate dot-work mandala on a round mirror.',
    description:
      'A stunning hand-painted mandala mirror featuring intricate dot-work detailing. Each concentric ring is carefully painted with precision, making every piece truly one of a kind. Perfect as a statement wall piece for your living room or bedroom.',
    price: '₹799',
    priceNum: 799,
    customizable: true,
    image: '/images/mandala_mirror.png',
    gradient: 'linear-gradient(135deg, #C8A96E 0%, #EDD9A3 50%, #8B6A2E 100%)',
  },
  {
    id: 2,
    name: 'Boho Mandala Mirror',
    category: 'Mirrors',
    shortDesc: 'Bohemian-style mandala with earthy tones.',
    description:
      'Inspired by bohemian aesthetics, this mandala mirror combines earthy tones with metallic gold accents. Macramé-style border elements give it a free-spirited, artisan feel that instantly warms up any space.',
    price: '₹999',
    priceNum: 999,
    customizable: true,
    image: '/images/mandala_mirror.png',
    gradient: 'linear-gradient(135deg, #8B6A2E 0%, #F5E6C8 50%, #C8A96E 100%)',
  },
  {
    id: 3,
    name: 'Floral Mandala Mirror',
    category: 'Mirrors',
    shortDesc: 'Delicate floral mandala with pastel accents.',
    description:
      'A delicate floral mandala mirror blending pastel pinks and golds into a soft, feminine design. Tiny raised petals add texture and dimension, making this piece a beautiful gift for loved ones.',
    price: '₹899',
    priceNum: 899,
    customizable: true,
    image: '/images/mandala_mirror.png',
    gradient: 'linear-gradient(135deg, #EDD9A3 0%, #C8A96E 50%, #F5E6C8 100%)',
  },

  /* ---- Nameplates ---- */
  {
    id: 4,
    name: 'Classic Resin Nameplate',
    category: 'Nameplates',
    shortDesc: 'Elegant resin nameplate with gold lettering.',
    description:
      'An elegant resin door nameplate with hand-placed gold foil lettering. Choose your family name, apartment number, or a custom message. Each nameplate is sealed in crystal-clear resin for lasting durability.',
    price: '₹499',
    priceNum: 499,
    customizable: true,
    image: '/images/resin_nameplate.png',
    gradient: 'linear-gradient(135deg, #F5E6C8 0%, #C8A96E 50%, #EDD9A3 100%)',
  },
  {
    id: 5,
    name: 'Floral Resin Nameplate',
    category: 'Nameplates',
    shortDesc: 'Nameplate with embedded dried flowers.',
    description:
      'A stunning nameplate with real dried flowers and botanical elements preserved in crystal-clear resin. Each piece captures nature\'s beauty alongside your personalized text, creating a truly unique welcome at your door.',
    price: '₹599',
    priceNum: 599,
    customizable: true,
    image: '/images/resin_nameplate.png',
    gradient: 'linear-gradient(135deg, #C8A96E 0%, #EDD9A3 50%, #F5E6C8 100%)',
  },
  {
    id: 6,
    name: 'LED Resin Nameplate',
    category: 'Nameplates',
    shortDesc: 'Backlit resin nameplate with warm LED glow.',
    description:
      'A modern resin nameplate featuring integrated warm-white LED backlighting. The soft glow highlights the embedded elements and lettering, creating a welcoming ambiance at your doorstep even after dark.',
    price: '₹799',
    priceNum: 799,
    customizable: true,
    image: '/images/resin_nameplate.png',
    gradient: 'linear-gradient(135deg, #EDD9A3 0%, #8B6A2E 50%, #C8A96E 100%)',
  },

  /* ---- Frames ---- */
  {
    id: 7,
    name: 'Pearl Resin Frame',
    category: 'Frames',
    shortDesc: 'Photo frame adorned with faux pearls.',
    description:
      'A photo frame embellished with faux pearls and gold resin accents. The elegant design makes it perfect for wedding photos, anniversary memories, or as a thoughtful gift. Fits standard 4×6 inch photos.',
    price: '₹399',
    priceNum: 399,
    customizable: true,
    image: '/images/photo_frame.png',
    gradient: 'linear-gradient(135deg, #8B6A2E 0%, #C8A96E 50%, #F5E6C8 100%)',
  },
  {
    id: 8,
    name: 'Botanical Resin Frame',
    category: 'Frames',
    shortDesc: 'Frame with pressed flowers and leaves.',
    description:
      'A beautiful frame featuring pressed flowers and leaves preserved in clear resin. Each frame is unique, with carefully arranged botanical elements that bring a touch of nature to your cherished photographs.',
    price: '₹449',
    priceNum: 449,
    customizable: true,
    image: '/images/photo_frame.png',
    gradient: 'linear-gradient(135deg, #C8A96E 0%, #F5E6C8 50%, #8B6A2E 100%)',
  },
  {
    id: 9,
    name: 'Shell Mosaic Frame',
    category: 'Frames',
    shortDesc: 'Coastal-themed frame with mini shells.',
    description:
      'A coastal-inspired frame decorated with hand-placed mini shells, sea glass fragments, and gold accents. Perfect for beach vacation photos or adding a seaside touch to any room in your home.',
    price: '₹499',
    priceNum: 499,
    customizable: true,
    image: '/images/photo_frame.png',
    gradient: 'linear-gradient(135deg, #F5E6C8 0%, #EDD9A3 50%, #C8A96E 100%)',
  },

  /* ---- Jewellery ---- */
  {
    id: 10,
    name: 'Floral Resin Pendant',
    category: 'Jewellery',
    shortDesc: 'Delicate pendant with real pressed flowers.',
    description:
      'A delicate pendant necklace featuring real pressed flowers encased in crystal-clear resin. Each pendant captures the beauty of nature in a wearable form. Available in round, teardrop, and heart shapes.',
    price: '₹299',
    priceNum: 299,
    customizable: true,
    image: '/images/resin_jewellery.png',
    gradient: 'linear-gradient(135deg, #EDD9A3 0%, #C8A96E 50%, #8B6A2E 100%)',
  },
  {
    id: 11,
    name: 'Gemstone Resin Earrings',
    category: 'Jewellery',
    shortDesc: 'Earrings with gemstone chip inclusions.',
    description:
      'Stunning stud earrings featuring genuine gemstone chips — amethyst, rose quartz, or jade — suspended in tinted resin. Lightweight, hypoallergenic, and available in multiple color combinations.',
    price: '₹249',
    priceNum: 249,
    customizable: true,
    image: '/images/resin_jewellery.png',
    gradient: 'linear-gradient(135deg, #C8A96E 0%, #8B6A2E 50%, #EDD9A3 100%)',
  },
  {
    id: 12,
    name: 'Gold Leaf Resin Ring',
    category: 'Jewellery',
    shortDesc: 'Statement ring with gold leaf flakes.',
    description:
      'A bold statement ring with shimmering gold leaf flakes suspended in transparent resin. The organic swirl pattern ensures no two rings are alike. Adjustable band fits most finger sizes.',
    price: '₹199',
    priceNum: 199,
    customizable: true,
    image: '/images/resin_jewellery.png',
    gradient: 'linear-gradient(135deg, #8B6A2E 0%, #EDD9A3 50%, #F5E6C8 100%)',
  },
]

export const categories = [
  'All',
  'Mirrors',
  'Nameplates',
  'Frames',
  'Jewellery',
  'Crochet',
  'Keychains',
  'Desk Decor',
  'Bookmarks',
  'Phone Covers',
]

export default products
