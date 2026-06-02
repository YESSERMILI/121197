
export interface Building {
  id: string;
  name: string;
  area: string;
  address: string;
  description: string;
  amenities: string[];
  images?: string[];
}

export interface Apartment {
  id: string;
  buildingId: string;
  unitNumber: string;
  status: 'available' | 'occupied' | 'maintenance';
  surface: number;
  bedrooms: number;
  bathrooms: number;
  floor: number;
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
  apartmentId?: string;
  images: string[];
  description: string;
  status: 'pending_approval' | 'published' | 'rejected' | 'paused';
  ownerId: string;
  views: number;
  createdAt: string;
}

export const BUILDINGS: Building[] = [
  {
    id: 'b1',
    name: 'The Azure Heights',
    area: 'Downtown',
    address: '101 Skyline Dr, Downtown',
    description: 'A premium glass skyscraper with unmatched 360-degree city views.',
    amenities: ['24/7 Security', 'Infinity Pool', 'Luxury Gym', 'Underground Parking', 'Concierge'],
    images: ['https://picsum.photos/seed/b1/1200/800']
  },
  {
    id: 'b2',
    name: 'Palm Residence',
    area: 'Beachside',
    address: '45 Palm Way, Beachside',
    description: 'Eco-friendly coastal living with direct beach access.',
    amenities: ['Beach Club', 'Yoga Studio', 'Private Garden', 'Electric Car Charging'],
    images: ['https://picsum.photos/seed/b2/1200/800']
  },
];

export const APARTMENTS: Apartment[] = [
  { id: 'a101', buildingId: 'b1', unitNumber: '4201', status: 'available', surface: 350, bedrooms: 4, bathrooms: 4.5, floor: 42 },
  { id: 'a102', buildingId: 'b1', unitNumber: '1505', status: 'available', surface: 120, bedrooms: 2, bathrooms: 2, floor: 15 },
  { id: 'a201', buildingId: 'b2', unitNumber: 'V-01', status: 'available', surface: 210, bedrooms: 3, bathrooms: 3, floor: 1 },
  { id: 'a202', buildingId: 'b2', unitNumber: '502', status: 'available', surface: 180, bedrooms: 3, bathrooms: 2, floor: 5 },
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
    apartmentId: 'a101',
    images: ['https://picsum.photos/seed/nexkey1/1200/800', 'https://picsum.photos/seed/nexkey1-2/1200/800'],
    description: 'Experience the pinnacle of urban living in this sprawling penthouse. Featuring floor-to-ceiling windows, smart home integration, and a private elevator lobby.',
    status: 'published',
    ownerId: 'owner_1',
    views: 1240,
    createdAt: new Date().toISOString()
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
    apartmentId: 'a102',
    images: ['https://picsum.photos/seed/nexkey2/1200/800'],
    description: 'A sleek, open-concept loft designed for modern professionals. High ceilings and industrial chic finishes throughout.',
    status: 'published',
    ownerId: 'owner_1',
    views: 850,
    createdAt: new Date().toISOString()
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
    apartmentId: 'a201',
    images: ['https://picsum.photos/seed/nexkey3/1200/800'],
    description: 'Direct beach access and private salt-water pool. This villa offers the ultimate relaxation and privacy.',
    status: 'published',
    ownerId: 'owner_2',
    views: 620,
    createdAt: new Date().toISOString()
  },
];
