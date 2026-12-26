/**
 * Centralized, editable data source for Bel-ami Franco-Pondicherrian Café.
 * All facts are verified from:
 *   1. Google Maps listing: https://maps.app.goo.gl/FjXw81HZSSTn3TAR6
 *   2. Uploaded printed menu photo (Jan 2025): /images/printed-menu.webp
 *
 * Fields set to null are intentionally omitted from the UI until verified.
 * Add official email, WhatsApp, or Facebook URLs here whenever available.
 */

export interface DaySchedule {
  day: string;
  /** 0 = Sunday, 1 = Monday, ... 6 = Saturday */
  dayIndex: number;
  label: string;
  ranges: Array<{ open: string; close: string }>; // 24-hour "HH:MM" in IST
  note?: string;
}

export type MenuCategory = 'all' | 'entrees' | 'mains' | 'desserts';

export type DietaryTag = 'veg' | 'vegan' | 'non-veg' | 'veg-option' | 'contains-eggs';

export interface MenuVariant {
  label: string;
  price: number;
}

export interface MenuItem {
  id: string;
  category: Exclude<MenuCategory, 'all'>;
  name: string;
  description?: string;
  price?: number;
  variants?: MenuVariant[];
  addOn?: string;
  dietary: DietaryTag;
  /** Only assign an authentic photo that genuinely represents this dish. */
  image?: string;
  imageAlt?: string;
}

export type GalleryCategory = 'all' | 'food' | 'interior' | 'entrance' | 'ambience';

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: Exclude<GalleryCategory, 'all'>;
  aspect: 'portrait' | 'landscape' | 'square';
  featured?: boolean;
}

export interface CustomerReview {
  id: string;
  author: string;
  badge: string;
  rating: number;
  relativeDate: string;
  text: string;
  mealType?: string;
  pricePerPerson?: string;
  highlights?: string;
}

export const CAFE_INFO = {
  brandName: 'Bel-ami',
  brandSubtitle: 'Franco-Pondicherrian Café',
  googleMapsListingName: 'Bel-Ami café, Pondicherry Creole restaurant',
  googleCategory: 'Indian restaurant · Creole & Franco-Pondicherrian Bistro',
  tagline: 'A quiet first-floor bistro where French elegance, Creole spice, and Vietnamese freshness meet.',
  shortDescription:
    'Tucked above a bright red doorway on La Bourdonnais Street, Bel-ami serves Franco-Pondicherrian, Creole, and Vietnamese plates in a calm, sunlit White Town space.',
  address: {
    street: '2, La Bourdonnais St',
    neighborhood: 'White Town',
    city: 'Puducherry',
    postalCode: '605001',
    country: 'India',
    full: '2, La Bourdonnais St, White Town, Puducherry, 605001',
    plusCode: 'WRHJ+9V Puducherry',
    floorNote: 'Located on the 1st floor above the Bel-ami red doorway.',
  },
  coordinates: {
    lat: 11.9284528,
    lng: 79.8322457,
  },
  timeZone: 'Asia/Kolkata',
  links: {
    googleMaps: 'https://maps.app.goo.gl/FjXw81HZSSTn3TAR6',
    googleMapsEmbed:
      'https://maps.google.com/maps?q=11.9284528,79.8322457&z=16&output=embed',
    reserveTable:
      'https://www.google.com/maps/reserve/v/dine/c/17N3NyyouSg?source=pa&opi=79508299&hl=en-IN',
    instagram: 'https://www.instagram.com/belami_pondichery/',
    instagramHandle: '@belami_pondichery',
    // Optional fields — fill in only once officially verified:
    email: null as string | null,
    whatsapp: null as string | null,
    facebook: null as string | null,
  },
  contact: {
    phoneDisplay: '+91 95141 99901',
    phoneRaw: '+919514199901',
    phoneLocal: '095141 99901',
  },
  rating: {
    score: 4.3,
    totalReviews: 158,
    breakdown: [
      { stars: 5, count: 109 },
      { stars: 4, count: 18 },
      { stars: 3, count: 14 },
      { stars: 2, count: 3 },
      { stars: 1, count: 14 },
    ],
  },
  reservationPartners: ['District Dining', 'Swiggy', 'Zomato'],
  verifiedHighlights: [
    {
      title: 'Triple-Fusion Kitchen',
      detail: 'Franco-Pondicherrian, Creole & Vietnamese dishes prepared fresh.',
    },
    {
      title: 'Vegetarian Friendly',
      detail: 'Dedicated vegetarian and vegan choices including Bo Bun & Assiette Pondichérienne.',
    },
    {
      title: 'First-Floor White Town Space',
      detail: 'Calm, naturally lit dining room with lotus mural and heritage street views.',
    },
    {
      title: 'Free Street & Lot Parking',
      detail: 'Reported by diners, alongside convenient dine-in table reservations.',
    },
  ],
  priceRangeNote: 'Typically ₹400–₹1,200 per person (as reported by Google Maps diners).',
};

/**
 * Primary weekly hours from the Google Maps listing.
 * Note: Holiday hours (such as New Year's Day) may vary.
 */
export const GOOGLE_MAPS_HOURS: DaySchedule[] = [
  { day: 'Monday', dayIndex: 1, label: '9:30 AM – 10:00 PM', ranges: [{ open: '09:30', close: '22:00' }] },
  { day: 'Tuesday', dayIndex: 2, label: 'Closed', ranges: [] },
  { day: 'Wednesday', dayIndex: 3, label: '9:30 AM – 10:00 PM', ranges: [{ open: '09:30', close: '22:00' }] },
  { day: 'Thursday', dayIndex: 4, label: '9:30 AM – 10:00 PM', ranges: [{ open: '09:30', close: '22:00' }] },
  {
    day: 'Friday',
    dayIndex: 5,
    label: '9:30 AM – 10:00 PM',
    ranges: [{ open: '09:30', close: '22:00' }],
    note: 'Holiday hours may differ',
  },
  { day: 'Saturday', dayIndex: 6, label: '9:30 AM – 10:00 PM', ranges: [{ open: '09:30', close: '22:00' }] },
  { day: 'Sunday', dayIndex: 0, label: '9:30 AM – 10:00 PM', ranges: [{ open: '09:30', close: '22:00' }] },
];

/**
 * Breakfast hours sub-schedule listed on Google Maps.
 */
export const BREAKFAST_HOURS: DaySchedule[] = [
  { day: 'Monday', dayIndex: 1, label: 'Closed', ranges: [] },
  { day: 'Tuesday', dayIndex: 2, label: '9:00 AM – 12:00 PM', ranges: [{ open: '09:00', close: '12:00' }] },
  { day: 'Wednesday', dayIndex: 3, label: '9:00 AM – 5:00 PM', ranges: [{ open: '09:00', close: '17:00' }] },
  { day: 'Thursday', dayIndex: 4, label: '9:00 AM – 2:30 PM', ranges: [{ open: '09:00', close: '14:30' }] },
  {
    day: 'Friday',
    dayIndex: 5,
    label: '11:00 AM – 2:30 PM',
    ranges: [{ open: '11:00', close: '14:30' }],
    note: 'Holiday hours may differ',
  },
  { day: 'Saturday', dayIndex: 6, label: '9:30 AM – 2:30 PM', ranges: [{ open: '09:30', close: '14:30' }] },
  { day: 'Sunday', dayIndex: 0, label: '9:00 AM – 2:30 PM', ranges: [{ open: '09:00', close: '14:30' }] },
];

/**
 * Split-shift hours printed on the Jan 2025 menu card photo.
 */
export const PRINTED_MENU_HOURS: DaySchedule[] = [
  {
    day: 'Monday',
    dayIndex: 1,
    label: '11:00 AM – 4:00 PM · 6:00 PM – 11:00 PM',
    ranges: [
      { open: '11:00', close: '16:00' },
      { open: '18:00', close: '23:00' },
    ],
    note: 'Last order: 3:15 PM & 10:15 PM',
  },
  {
    day: 'Tuesday',
    dayIndex: 2,
    label: '11:00 AM – 4:00 PM · 6:00 PM – 11:00 PM',
    ranges: [
      { open: '11:00', close: '16:00' },
      { open: '18:00', close: '23:00' },
    ],
    note: 'Last order: 3:15 PM & 10:15 PM',
  },
  { day: 'Wednesday', dayIndex: 3, label: 'Closed', ranges: [] },
  {
    day: 'Thursday',
    dayIndex: 4,
    label: '11:00 AM – 4:00 PM · 6:00 PM – 11:00 PM',
    ranges: [
      { open: '11:00', close: '16:00' },
      { open: '18:00', close: '23:00' },
    ],
    note: 'Last order: 3:15 PM & 10:15 PM',
  },
  {
    day: 'Friday',
    dayIndex: 5,
    label: '11:00 AM – 4:00 PM · 6:00 PM – 11:00 PM',
    ranges: [
      { open: '11:00', close: '16:00' },
      { open: '18:00', close: '23:00' },
    ],
    note: 'Last order: 3:15 PM & 10:15 PM',
  },
  {
    day: 'Saturday',
    dayIndex: 6,
    label: '11:00 AM – 4:00 PM · 6:00 PM – 11:00 PM',
    ranges: [
      { open: '11:00', close: '16:00' },
      { open: '18:00', close: '23:00' },
    ],
    note: 'Last order: 3:15 PM & 10:15 PM',
  },
  {
    day: 'Sunday',
    dayIndex: 0,
    label: '11:00 AM – 4:00 PM · 6:00 PM – 11:00 PM',
    ranges: [
      { open: '11:00', close: '16:00' },
      { open: '18:00', close: '23:00' },
    ],
    note: 'Last order: 3:15 PM & 10:15 PM',
  },
];

export const MENU_CATEGORIES: Array<{
  id: MenuCategory;
  label: string;
  french?: string;
}> = [
  { id: 'all', label: 'All Dishes' },
  { id: 'entrees', label: 'Starters', french: 'Entrées' },
  { id: 'mains', label: 'Mains', french: 'Plats' },
  { id: 'desserts', label: 'Sweet Bites', french: 'Plaisirs Sucrées' },
];

/**
 * Exact menu transcribed from Bel-ami's printed menu photograph (Jan 2025).
 * No prices or dishes have been invented.
 */
export const MENU_ITEMS: MenuItem[] = [
  // ENTRÉES - STARTERS
  {
    id: 'chayo',
    category: 'entrees',
    name: "Vietnamese New Year's chayo",
    description: 'Crispy Vietnamese spring rolls served with fresh greens and dipping sauce.',
    variants: [
      { label: 'Chicken', price: 395 },
      { label: 'Veg', price: 345 },
    ],
    dietary: 'veg-option',
    image: '/images/food-chayo.webp',
    imageAlt: "Golden fried Vietnamese New Year's chayo spring rolls served with dipping sauce at Bel-ami",
  },
  {
    id: 'burrata',
    category: 'entrees',
    name: 'Burrata cheese from Pondichéry',
    description: 'Served with pistachio pesto crostini.',
    price: 525,
    dietary: 'veg',
  },
  {
    id: 'salade-chakral',
    category: 'entrees',
    name: 'Salade composée chakral',
    description:
      'Salad bowl containing grated carrots, beetroot, white radish, green salad leaves, seasoned with a mustard, onions & parsley vinaigrette.',
    price: 385,
    addOn: 'Boiled eggs + ₹30',
    dietary: 'veg',
  },
  {
    id: 'cucumber-salad',
    category: 'entrees',
    name: 'Cucumber salad',
    description: 'Served with yoghurt, garlic and olive oil and served with baguette bread.',
    price: 325,
    dietary: 'veg',
  },

  // PLATS - MAINS
  {
    id: 'banh-mi',
    category: 'mains',
    name: 'Banh mi sandwich',
    description:
      'Lemongrass infused chicken with daikon pickle and green chilly served in a traditional french baguette, served with french fries.',
    price: 450,
    addOn: 'Fried egg + ₹30',
    dietary: 'non-veg',
  },
  {
    id: 'bo-bun',
    category: 'mains',
    name: 'Bo bun bowl',
    description:
      'Bowl with rice vermicelli, daikon pickle, lemongrass infused meat, grated carrot, mint, coriander leaves and served with two chayo & homemade nuoc mam.',
    variants: [
      { label: 'Chicken', price: 465 },
      { label: 'Prawn', price: 555 },
      { label: 'Vegan', price: 425 },
    ],
    dietary: 'veg-option',
    image: '/images/food-bobun.webp',
    imageAlt: 'Vietnamese Bo bun bowl with herbs, cucumber, carrots, sliced chayo and nuoc mam at Bel-ami',
  },
  {
    id: 'bouillabaisse',
    category: 'mains',
    name: 'Bouillabaisse Pondichérienne',
    description:
      'Traditional coconut curry cooked with “manatakali” spinach & prawns, served with white rice & tomato rougail.',
    price: 550,
    addOn: 'Homemade prawn pickle + ₹65',
    dietary: 'non-veg',
  },
  {
    id: 'chicken-sesame-curry',
    category: 'mains',
    name: 'Chicken sesame coconut curry',
    description:
      'Chicken thighs cooked with ginger and coconut milk, served with white rice, tapioca papad and tomato rougail.',
    price: 450,
    dietary: 'non-veg',
  },
  {
    id: 'vietnamese-pork',
    category: 'mains',
    name: 'Vietnamese caramelized pork',
    description:
      'Pork cooked in a sweet coconut water sauce and perfumed with ginger, served with white rice and a fried egg.',
    price: 615,
    dietary: 'non-veg',
  },
  {
    id: 'french-steak',
    category: 'mains',
    name: 'French style steak',
    description:
      'Garlic infused beef fillet cooked in butter & thyme, served with french fries and pepper cream sauce.',
    price: 595,
    dietary: 'non-veg',
  },
  {
    id: 'assiette-pondicherienne',
    category: 'mains',
    name: 'Assiette Pondichérienne',
    description: 'Coconut rice, banana flower vadai, vegetable of the day, vegetable gravy, tapioca papad.',
    price: 400,
    dietary: 'veg',
  },
  {
    id: 'pistachio-farfalle',
    category: 'mains',
    name: 'Pistachio & basil pesto farfalle',
    description: 'Farfalle pasta tossed in pistachio and basil pesto.',
    price: 450,
    dietary: 'veg',
  },
  {
    id: 'seafood-bisque-farfalle',
    category: 'mains',
    name: 'Seafood bisque farfalle',
    description: 'Farfalle pasta in a rich seafood bisque.',
    price: 475,
    dietary: 'non-veg',
  },
  {
    id: 'aubergines-curry',
    category: 'mains',
    name: 'Bel-Ami aubergines curry',
    description: 'Aubergines curry with rice, tapioca papad & tomato rougail.',
    price: 425,
    dietary: 'veg',
  },
  {
    id: 'italian-ravioli',
    category: 'mains',
    name: 'Homemade Italian ravioli',
    description: 'Choice of spinach & ricotta, or mushroom & parmesan.',
    price: 515,
    dietary: 'veg',
  },

  // PLAISIRS SUCRÉES - SWEET BITES
  {
    id: 'mousse-au-chocolat',
    category: 'desserts',
    name: 'Mousse au chocolat',
    description: 'French classic chocolate mousse (contains eggs).',
    price: 360,
    dietary: 'contains-eggs',
  },
  {
    id: 'creme-caramel',
    category: 'desserts',
    name: 'Crème caramel à citronelle et la crème de coco',
    description: 'Lemongrass caramel custard with coconut cream.',
    price: 320,
    dietary: 'contains-eggs',
  },
  {
    id: 'pain-perdu',
    category: 'desserts',
    name: 'Pain perdu au caramel beurre salé',
    description: 'French toast with salted caramel.',
    price: 360,
    dietary: 'contains-eggs',
  },
];

/**
 * Additional dishes mentioned by diners in Google Maps reviews or on the cafe chalkboard.
 * Availability and pricing vary — ask your server when visiting.
 */
export const GUEST_MENTIONED_DISHES = [
  'Chicken Pho',
  'Fish Moile',
  'Prawn Fry',
  'Chicken Cutlets',
  'Malabar Fish Curry',
  'Fresh Boissons',
];

export const GALLERY_CATEGORIES: Array<{ id: GalleryCategory; label: string }> = [
  { id: 'all', label: 'All Photos' },
  { id: 'food', label: 'Food & Beverages' },
  { id: 'interior', label: 'Café Interiors' },
  { id: 'entrance', label: 'Entrance & Outdoor' },
  { id: 'ambience', label: 'Ambience & Views' },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'g-entrance',
    src: '/images/exterior-entrance.webp',
    alt: 'Bel-ami Franco-Pondicherrian Cafe red doorway entrance with bougainvillea and chalkboard on La Bourdonnais Street',
    caption: 'The red doorway entrance beneath the bougainvillea-draped Bel-ami awning on La Bourdonnais Street.',
    category: 'entrance',
    aspect: 'portrait',
    featured: true,
  },
  {
    id: 'g-bobun',
    src: '/images/food-bobun.webp',
    alt: 'Vietnamese Bo Bun noodle bowl with fresh mint, coriander, cucumber, lime, and chayo rolls at Bel-ami',
    caption: 'Bo bun bowl with fresh mint, coriander, crisp vegetables, sliced chayo, and homemade nuoc mam.',
    category: 'food',
    aspect: 'portrait',
  },
  {
    id: 'g-nook',
    src: '/images/interior-nook.webp',
    alt: 'Evening atmosphere inside Bel-ami first-floor dining room with warm lamps, green leather armchairs, and lotus mural',
    caption: 'Warm evening glow inside the first-floor dining room with the hand-painted lotus mural.',
    category: 'interior',
    aspect: 'landscape',
    featured: true,
  },
  {
    id: 'g-curry-bowls',
    src: '/images/food-curry-bowls.webp',
    alt: 'Blue ceramic curry bowls and steamed white rice set on woven green placemats inside Bel-ami',
    caption: 'House curries served in deep blue ceramics with steamed rice against the sunlit lotus room.',
    category: 'food',
    aspect: 'portrait',
  },
  {
    id: 'g-lounge',
    src: '/images/hero-interior.webp',
    alt: 'Green leather armchairs, ochre cushions, and potted plants beside the lotus mural at Bel-ami Pondicherry',
    caption: 'The lotus-mural lounge corner with vintage green leather armchairs and woven olive placemats.',
    category: 'interior',
    aspect: 'portrait',
  },
  {
    id: 'g-chayo',
    src: '/images/food-chayo.webp',
    alt: 'Crispy golden Vietnamese New Years chayo spring rolls plated with lettuce, tomato, and dipping sauce',
    caption: "Crispy Vietnamese New Year's chayo served with fresh greens and dipping sauce.",
    category: 'food',
    aspect: 'landscape',
  },
  {
    id: 'g-mirror',
    src: '/images/interior-mirror.webp',
    alt: 'Sunlit dining room at Bel-ami featuring an arched painted partition, red oxide flooring, and White Town street greenery',
    caption: 'Morning light through bamboo blinds, arched painted woodwork, and classic red oxide floors.',
    category: 'interior',
    aspect: 'portrait',
  },
  {
    id: 'g-noodles',
    src: '/images/food-noodles.webp',
    alt: 'Fresh noodle bowl topped with tofu, fried shallots, and coriander on a table at Bel-ami',
    caption: 'A steaming bowl of noodles with tofu, herbs, and house accompaniments by the table lamp.',
    category: 'food',
    aspect: 'portrait',
  },
  {
    id: 'g-window',
    src: '/images/interior-window.webp',
    alt: 'Evening window view from Bel-ami looking across to a blue-shuttered colonial building in White Town',
    caption: 'Twilight reflections from the first-floor window looking over White Town’s heritage streetscape.',
    category: 'ambience',
    aspect: 'landscape',
  },
  {
    id: 'g-crab',
    src: '/images/food-crab.webp',
    alt: 'Coastal masala crab garnished with fresh coriander served on a green banana leaf at Bel-ami',
    caption: 'Coastal masala crab finished with fresh coriander on a vibrant banana leaf.',
    category: 'food',
    aspect: 'portrait',
  },
  {
    id: 'g-spread',
    src: '/images/food-spread.webp',
    alt: 'Table spread featuring brioche burger, golden fries, Vietnamese chayo rolls, and black coffee at Bel-ami',
    caption: 'An easy evening table with chayo rolls, burger and fries, and a warm cup of coffee.',
    category: 'ambience',
    aspect: 'portrait',
  },
  {
    id: 'g-burger',
    src: '/images/food-burger.webp',
    alt: 'Brioche burger served with crispy golden fries and two house dips at Bel-ami Pondicherry',
    caption: 'Brioche burger with golden fries and house dips on Bel-ami’s signature woven placemat.',
    category: 'food',
    aspect: 'portrait',
  },
];

/**
 * Genuine verbatim customer reviews extracted directly from the Google Maps listing.
 */
export const GOOGLE_REVIEWS: CustomerReview[] = [
  {
    id: 'r-queen',
    author: 'Queen',
    badge: 'Local Guide · 34 reviews',
    rating: 5,
    relativeDate: 'Edited 3 months ago',
    text: 'This is my second visit to pondicherry and my first to Bel-Ami cafe. Its on the first floor, simple, elegant and peaceful place. It gave me some real Boho vibes. Bright colors, well lighted plc and cozy. Great plc for couples, friends and family. Very polite and gracious waitress and their service. Some really delicious food. Overall a must visit if you are around that area.',
    mealType: 'Lunch',
    pricePerPerson: '₹1,600–1,800',
    highlights: 'Food 5 · Service 5 · Atmosphere 5',
  },
  {
    id: 'r-abhranuj',
    author: 'Abhranuj Podder',
    badge: 'Local Guide · 12 reviews',
    rating: 5,
    relativeDate: '3 months ago',
    text: 'The cafe was so peaceful and overall ambience was good. The waitresses were nice and polite. The food they recommended were all too good and delicious. They have franco pondicherry mixed cuisine along with vietnamese food items. The price was also reasonable.',
    mealType: 'Dinner',
    highlights: 'Food 5 · Service 5 · Atmosphere 4',
  },
  {
    id: 'r-nikhil',
    author: 'Nikhil Jacob',
    badge: 'Local Guide · 3 reviews',
    rating: 5,
    relativeDate: '3 months ago',
    text: 'Had a really pleasant experience at Bel-Ami. The food was genuinely good, the ambience was beautiful and relaxing, and the service was attentive and friendly throughout. Everything came together really well. Definitely a place I’d be happy to visit again. Highly recommended if you’re looking for good food, a great ambience, and good service.',
    mealType: 'Lunch',
    pricePerPerson: '₹400–600',
    highlights: 'Food 5 · Service 5 · Atmosphere 5',
  },
  {
    id: 'r-rohan',
    author: 'Rohan Khanna',
    badge: 'Local Guide · 22 reviews',
    rating: 5,
    relativeDate: '2 months ago',
    text: 'The food was very good, and the ambience too was very well put together. I was not expecting to find a triple fusion restauraunt in Pondicherry, but it was nicely done.',
    mealType: 'Dinner',
    pricePerPerson: '₹1,000–1,200',
    highlights: 'Food 5 · Service 5 · Vegetarian options recommended',
  },
  {
    id: 'r-chitra',
    author: 'Chitra pudhuvai',
    badge: 'Local Guide · 17 reviews',
    rating: 4,
    relativeDate: 'a month ago',
    text: 'lovely spot in Pondicherry with a great ambience and welcoming vibes. And the highlight? The best Chaiyyo in town! A perfect place to relax and unwind. Definitely worth a visit!',
    mealType: 'Dinner',
    pricePerPerson: '₹800–1,000',
    highlights: 'Food 4 · Service 4 · Atmosphere 4',
  },
];

export const REVIEW_TOPICS: Array<{ label: string; count: number }> = [
  { label: 'Vietnamese cuisine', count: 14 },
  { label: 'Creole dishes', count: 5 },
  { label: 'Pho', count: 5 },
  { label: 'French toast', count: 4 },
  { label: 'Caramelized pork', count: 3 },
  { label: 'Unique dishes', count: 3 },
  { label: 'Banh mi', count: 2 },
  { label: 'Bo bun', count: 2 },
  { label: 'Curated menu', count: 2 },
  { label: 'Franco-Pondicherry food', count: 2 },
];
