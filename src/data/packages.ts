export interface PackageData {
  id: string;
  name: string;
  displayName: string;
  image: string;
  facilities: string[];
}

export interface PriceRow {
  group: string;
  price: string;
}

export interface PriceTable {
  title: string;
  headerColor: string;
  borderColor: string;
  prices: PriceRow[];
}

export const packages: PackageData[] = [
  {
    id: 'paket-hemat',
    name: 'Paket Hemat',
    displayName: 'Paket 2 Hari 1 Malam',
    image: '/images/PWS1.jpg',
    facilities: [
      'Transportasi PP (kapal kayu)',
      'Welcome Drink',
      'Homestay AC',
      'Makan 3x',
      'Snorkeling (alat + guide)',
      'Sepeda Santai',
      'Dokumentasi underwater',
      'Air mineral selama snorkeling',
      'Free parkir masuk ke pantai perawan 1 hari',
      'BBQ (Ikan + Cumi)',
    ],
  },
  {
    id: 'paket-favorit',
    name: 'Paket Favorit',
    displayName: 'Paket 3 Hari 2 Malam',
    image: '/images/PWS2.jpg',
    facilities: [
      'Transportasi PP (kapal kayu)',
      'Welcome Drink',
      'Homestay AC',
      'Makan 6x',
      'Snorkeling (alat + guide)',
      'Sepeda Santai',
      'Dokumentasi underwater',
      'Air mineral selama snorkeling',
      'Free parkir masuk ke pantai perawan 1 hari',
      'BBQ (Ikan + Cumi)',
    ],
  },
  {
    id: 'paket-eksklusif',
    name: 'Paket Eksklusif',
    displayName: 'Paket 2 Hari 1 Malam (Marina Ancol)',
    image: '/images/PWS3.jpg',
    facilities: [
      'Transportasi PP (speedboat)',
      'Welcome Drink',
      'Homestay AC',
      'Makan 3x',
      'Snorkeling (alat + guide)',
      'Sepeda Santai',
      'Dokumentasi underwater',
      'Air mineral selama snorkeling',
      'Free parkir masuk ke pantai perawan 1 hari',
      'BBQ (Ikan + Cumi)',
    ],
  },
];

export const priceTables: PriceTable[] = [
  {
    title: 'Paket via Kali Adem Muara Angke (2 Hari 1 Malam)',
    headerColor: 'bg-primary text-white',
    borderColor: 'border-primary',
    prices: [
      { group: '2 orang', price: '885.000' },
      { group: '3 orang', price: '735.000' },
      { group: '4 orang', price: '615.000' },
      { group: '5 orang', price: '555.000' },
      { group: '6 orang', price: '495.000' },
      { group: '7 orang', price: '465.000' },
      { group: '8 orang', price: '445.000' },
      { group: '9 orang', price: '415.000' },
      { group: '10 - 20 orang', price: '385.000' },
      { group: '21 - 50 orang', price: '355.000' },
      { group: '>51 orang', price: '345.000' },
    ],
  },
  {
    title: 'Paket via Kali Adem Muara Angke (3 Hari 2 Malam)',
    headerColor: 'bg-success text-white',
    borderColor: 'border-success',
    prices: [
      { group: '2 orang', price: '1.185.000' },
      { group: '3 orang', price: '1.085.000' },
      { group: '4 orang', price: '975.000' },
      { group: '5 orang', price: '855.000' },
      { group: '6 orang', price: '725.000' },
      { group: '7 orang', price: '705.000' },
      { group: '8 orang', price: '665.000' },
      { group: '9 orang', price: '615.000' },
      { group: '10 - 20 orang', price: '595.000' },
      { group: '21 - 50 orang', price: '575.000' },
      { group: '>51 orang', price: '555.000' },
    ],
  },
  {
    title: 'Paket via Marina Ancol (2 Hari 1 Malam)',
    headerColor: 'bg-warning',
    borderColor: 'border-warning',
    prices: [
      { group: '2 orang', price: '1.355.000' },
      { group: '3 orang', price: '1.105.000' },
      { group: '4 orang', price: '985.000' },
      { group: '5 orang', price: '925.000' },
      { group: '6 orang', price: '885.000' },
      { group: '7 orang', price: '835.000' },
      { group: '8 orang', price: '805.000' },
      { group: '9 orang', price: '745.000' },
      { group: '10 - 20 orang', price: '685.000' },
      { group: '21 - 50 orang', price: '675.000' },
      { group: '>51 orang', price: '665.000' },
    ],
  },
];

export const additionalCosts = [
  { name: 'Tiket masuk Pantai Bintang', price: '2.500' },
  { name: 'Banana Boat', price: '35.000' },
  { name: 'Tips Guide', price: 'Suka rela' },
];

export const galleryImages = [
  'IMG-20250404-WA0001.jpg',
  'IMG-20250404-WA0002.jpg',
  'IMG-20250404-WA0003.jpg',
  'IMG-20250404-WA0004.jpg',
  'IMG-20250404-WA0005.jpg',
  'IMG-20250404-WA0006.jpg',
  'IMG-20250404-WA0007.jpg',
  'IMG-20250404-WA0008.jpg',
  'IMG-20250404-WA0009.jpg',
  'IMG-20250404-WA0010.jpg',
  'IMG-20250404-WA0011.jpg',
  'IMG-20250404-WA0012.jpg',
  'IMG-20250404-WA0013.jpg',
  'IMG-20250404-WA0014.jpg',
  'IMG-20250404-WA0015.jpg',
  'WhatsApp Image 2025-04-13 at 16.35.21_c89110c5.jpg',
  'WhatsApp Image 2025-04-13 at 16.35.22_b4967e41.jpg',
  'WhatsApp Image 2025-04-18 at 13.07.09_5aeb625b.jpg',
  'WhatsApp Image 2025-04-18 at 13.07.10_0008a258.jpg',
  'WhatsApp Image 2025-04-18 at 13.07.10_3f78a929.jpg',
  'G0380806.JPG',
  'G0420853.JPG',
  'G0460914.JPG',
  'GOPR0755.JPG',
  'GOPR0756.JPG',
  'GOPR0759.JPG',
  'GOPR0775.JPG',
  'GOPR0802.JPG',
];

export const WHATSAPP_NUMBER = '6287792832018';
export const EMAIL = 'Trip@fnftravelpulaupari.com';
