
export interface Building {
  id: string;
  name: string;
  area: string;
  address: string;
  description: string;
  amenities: string[];
}

export interface Listing {
  id: string;
  title: string;
  price: number;
  type: 'sale' | 'rent';
  bedrooms: number;
  bathrooms: number;
  surface: number;
  floor: number;
  buildingId: string;
  images: string[];
  description: string;
  status: 'available' | 'sold' | 'pending';
}

export const BUILDINGS: Building[] = [
  {
    id: 'b1',
    name: 'The Azure Heights',
    area: 'Downtown',
    address: '101 Skyline Dr, Downtown',
    description: 'A premium glass skyscraper with unmatched 360-degree city views.',
    amenities: ['24/7 Security', 'Infinity Pool', 'Luxury Gym', 'Underground Parking', 'Concierge'],
  },
  {
    id: 'b2',
    name: 'Palm Residence',
    area: 'Beachside',
    address: '45 Palm Way, Beachside',
    description: 'Eco-friendly coastal living with direct beach access.',
    amenities: ['Beach Club', 'Yoga Studio', 'Private Garden', 'Electric Car Charging'],
  },
];

export const LISTINGS: Listing[] = [
  {
    id: 'l1',
    title: 'Ultra-Luxury Penthouse with Skyline View',
    price: 4500000,
    type: 'sale',
    bedrooms: 4,
    bathrooms: 4.5,
    surface: 350,
    floor: 42,
    buildingId: 'b1',
    images: ['https://picsum.photos/seed/nexkey1/1200/800', 'https://picsum.photos/seed/nexkey1-2/1200/800'],
    description: 'Experience the pinnacle of urban living in this sprawling penthouse. Featuring floor-to-ceiling windows, smart home integration, and a private elevator lobby.',
    status: 'available',
  },
  {
    id: 'l2',
    title: 'Modern Minimalist Loft in Azure',
    price: 12500,
    type: 'rent',
    bedrooms: 2,
    bathrooms: 2,
    surface: 120,
    floor: 15,
    buildingId: 'b1',
    images: ['https://picsum.photos/seed/nexkey2/1200/800'],
    description: 'A sleek, open-concept loft designed for modern professionals. High ceilings and industrial chic finishes throughout.',
    status: 'available',
  },
  {
    id: 'l3',
    title: 'Oceanfront Villa at Palm Residence',
    price: 2800000,
    type: 'sale',
    bedrooms: 3,
    bathrooms: 3,
    surface: 210,
    floor: 1,
    buildingId: 'b2',
    images: ['https://picsum.photos/seed/nexkey3/1200/800'],
    description: 'Direct beach access and private salt-water pool. This villa offers the ultimate relaxation and privacy.',
    status: 'available',
  },
  {
    id: 'l4',
    title: 'Spacious Family Apartment',
    price: 8500,
    type: 'rent',
    bedrooms: 3,
    bathrooms: 2,
    surface: 180,
    floor: 5,
    buildingId: 'b2',
    images: ['https://picsum.photos/seed/nexkey4/1200/800'],
    description: 'Perfect for families, this apartment includes a dedicated playroom area and is steps away from the private park.',
    status: 'available',
  },
];
