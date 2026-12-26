export const photos = {
  sunset: './images/accra-evening.webp',
  guest: './images/guest.webp',
  coast: './images/coast.webp',
  tower: './images/signature.webp',
  madina: './images/madina.webp',
  westlands: './images/westlands.webp',
  studio: './images/studio.webp',
  bedroom: './images/stays-hero.webp',
  residence: './images/stays-exterior.webp',
  twin: './images/stays-room.webp',
};

export const slides = [
  { src: photos.sunset, caption: 'Sunset from an apartment in Accra' },
  { src: photos.bedroom, caption: 'A sunny room near campus' },
  { src: photos.coast, caption: 'A poolside retreat on the coast of Ghana' },
];

export type Mode = 'short' | 'hostel';
export type Section = 'home' | 'map' | 'bookings' | 'profile';
export const campuses = {
  Legon: 'Accra',
  KNUST: 'Kumasi',
  UCC: 'Cape Coast',
  UPSA: 'Accra',
  UDS: 'Tamale',
} as const;
export type Campus = keyof typeof campuses;

type Listing = {
  name: string;
  area: string;
  city: (typeof campuses)[Campus];
  distance: number;
  point: [number, number];
  price: number;
  verified: boolean;
  photos: string[];
  description: string;
};

type Nightly = Listing & {
  mode: 'short';
  kind: 'Private room' | 'Entire place';
  beds: number;
  baths: number;
  sleeps: number;
  instant: boolean;
};

type Semester = Listing & {
  mode: 'hostel';
  noAgent: boolean;
  light: number;
  water: number;
};

export type Stay = Nightly | Semester;

// Example inventory for the interactive preview, not live availability.
export const stays: Stay[] = [
  {
    mode: 'short', name: 'Signature', area: 'Shiashie', city: 'Accra',
    distance: 3, point: [59, 62], price: 3000, verified: true,
    kind: 'Private room', beds: 1, baths: 1, sleeps: 2, instant: true,
    photos: [photos.tower, photos.studio, photos.sunset],
    description: 'A bright private suite in Shiashie with a rooftop pool and sweeping views over Accra. Close to Accra Mall and a short ride from the airport.',
  },
  {
    mode: 'short', name: 'Madina Transit Suite', area: 'Madina', city: 'Accra',
    distance: 4.3, point: [67, 40], price: 180, verified: true,
    kind: 'Private room', beds: 1, baths: 1, sleeps: 2, instant: true,
    photos: [photos.madina, photos.bedroom],
    description: 'A practical en-suite room beside Madina market for guests arriving late or leaving early. Trotros to Legon run every few minutes.',
  },
  {
    mode: 'short', name: 'Westlands Two-Bedroom', area: 'Westlands', city: 'Accra',
    distance: 5.3, point: [28, 51], price: 750, verified: true,
    kind: 'Entire place', beds: 2, baths: 2, sleeps: 4, instant: false,
    photos: [photos.westlands, photos.studio, photos.twin],
    description: 'A quiet apartment for families and friends. Two bedrooms, a private kitchen and a sunny living room give everyone space to settle in.',
  },
  {
    mode: 'short', name: 'Legon Garden Studio', area: 'Legon', city: 'Accra',
    distance: 1.4, point: [45, 53], price: 320, verified: false,
    kind: 'Entire place', beds: 1, baths: 1, sleeps: 2, instant: false,
    photos: [photos.studio, photos.residence],
    description: 'A self-contained studio near the University of Ghana with garden views, a kitchenette and space to work.',
  },
  {
    mode: 'hostel', name: 'Haatso Premium Residence', area: 'Haatso', city: 'Accra',
    distance: 2, point: [32, 42], price: 4800, verified: true,
    light: 4.9, water: 4.9, noAgent: true, photos: [photos.residence, photos.twin],
    description: 'A two-person room with dedicated study desks. The residence has a landscaped courtyard and is a short ride from campus.',
  },
  {
    mode: 'hostel', name: 'East Legon Heights', area: 'East Legon', city: 'Accra',
    distance: 2.9, point: [70, 55], price: 3500, verified: true,
    light: 4.5, water: 4.8, noAgent: true, photos: [photos.bedroom, photos.residence],
    description: 'A quiet single room in East Legon with a reading desk and access to a shared kitchen, laundry and study lounge.',
  },
  {
    mode: 'hostel', name: 'Madina Lodge', area: 'Madina', city: 'Accra',
    distance: 4.3, point: [65, 40], price: 2600, verified: true,
    light: 4.6, water: 4.5, noAgent: true, photos: [photos.twin, photos.madina],
    description: 'Share a bright twin room with a friend. Local shops and direct transport to campus are both just outside the gate.',
  },
  {
    mode: 'hostel', name: 'Westlands Study Suites', area: 'Westlands', city: 'Accra',
    distance: 5.8, point: [26, 54], price: 6500, verified: false,
    light: 4.8, water: 4.7, noAgent: false, photos: [photos.studio, photos.westlands],
    description: 'A private room with a shared living space, a reading room and a communal kitchen in Westlands.',
  },
  {
    mode: 'short', name: 'Ayeduase Hideaway', area: 'Ayeduase', city: 'Kumasi',
    distance: 1.2, point: [53, 47], price: 280, verified: true,
    kind: 'Private room', beds: 1, baths: 1, sleeps: 2, instant: true,
    photos: [photos.bedroom, photos.madina],
    description: 'A peaceful private room by the university, with a dedicated desk and a private bathroom.',
  },
  {
    mode: 'hostel', name: 'Kumasi Study House', area: 'Bomso', city: 'Kumasi',
    distance: 2.1, point: [41, 55], price: 2800, verified: true,
    light: 4.7, water: 4.8, noAgent: true, photos: [photos.twin, photos.residence],
    description: 'Shared rooms near KNUST with a sunny courtyard and space to study.',
  },
  {
    mode: 'short', name: 'Atlantic Retreat', area: 'Amamoma', city: 'Cape Coast',
    distance: 2.3, point: [42, 64], price: 950, verified: true,
    kind: 'Entire place', beds: 2, baths: 2, sleeps: 4, instant: true,
    photos: [photos.coast, photos.westlands],
    description: 'A two-bedroom holiday home with access to a pool and sweeping views of the Atlantic.',
  },
  {
    mode: 'hostel', name: 'Amamoma Court', area: 'Amamoma', city: 'Cape Coast',
    distance: 1.6, point: [46, 57], price: 2900, verified: true,
    light: 4.6, water: 4.7, noAgent: true, photos: [photos.residence, photos.twin],
    description: 'A two-person room near UCC with individual study desks and a shared kitchen.',
  },
  {
    mode: 'short', name: 'Savanna Guest Suite', area: 'Dungu', city: 'Tamale',
    distance: 2.2, point: [52, 52], price: 270, verified: true,
    kind: 'Private room', beds: 1, baths: 1, sleeps: 2, instant: true,
    photos: [photos.studio, photos.westlands],
    description: 'An en-suite room in a quiet part of Tamale, with a workspace and a shared lounge.',
  },
  {
    mode: 'hostel', name: 'Dungu Residence', area: 'Dungu', city: 'Tamale',
    distance: 1.5, point: [50, 55], price: 2400, verified: true,
    light: 4.5, water: 4.6, noAgent: true, photos: [photos.twin, photos.bedroom],
    description: 'A shared room close to the UDS campus, with study areas and regular transport to town.',
  },
];

export const money = (price: number) => `GH\u00a2${price.toLocaleString('en-US')}`;
export const unit = (stay: Stay) => stay.mode === 'short' ? 'night' : 'semester';
export const plural = (n: number, label: string) => `${n} ${label}${n === 1 ? '' : 's'}`;
export const whatsapp = (text: string) => `https://wa.me/233240352196?text=${encodeURIComponent(text)}`;

export function campusDistance(place: Stay, campus: Campus) {
  if (campus !== 'UPSA') return place.distance;
  return ({ Madina: 1.6, Shiashie: 4.8, Legon: 3.4, 'East Legon': 2.2, Westlands: 7.1, Haatso: 5.7 } as Record<string, number>)[place.area] ?? place.distance;
}

export const faqs = [
  ['Is Stays only for students?', 'No. Anyone can book a private room or an entire place by the night. Choose Hostels to compare student accommodation by the semester, or switch to Short stays for a trip.'],
  ['What does Stays Verified mean?', 'The Stays team checks the property, photos and listed amenities. Look for the green check mark on a listing or filter the map to show verified places.'],
  ['How much does it cost to use Stays?', 'Downloading Stays and browsing are free. Short stays are priced per night. Student hostel bookings require a one-time GH\u00a250 unlock fee, separate from the semester rate. Check the full price in the app before you pay.'],
  ['Can I pay with Mobile Money?', 'Yes. You can pay with MoMo in the app. Eligible hostels also let you split the semester price into four monthly installments. Find payments and receipts under Bookings.'],
  ['Can I cancel a short stay?', 'Open Bookings in Stays, select your reservation and choose Cancel stay. Some properties offer free cancellation up to 48 hours before check-in. Check the policy on your listing for the exact deadline.'],
  ['Where can I download Stays?', 'Stays is available on all major app stores, including the App Store for iPhone and Google Play for Android. Choose Get the app to find Stays in your store or request a direct link.'],
] as const;