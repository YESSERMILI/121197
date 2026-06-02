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
  {
    id: 'b3',
    name: 'Skyline Plaza',
    area: 'Financial District',
    address: '88 Commerce Blvd, Financial District',
    description: 'Modern corporate-style living for professionals in the heart of the city.',
    amenities: ['Business Lounge', 'High-speed Elevators', 'Rooftop Bar', 'Spa'],
    images: ['https://picsum.photos/seed/b3/1200/800']
  },
  {
    id: 'b4',
    name: 'Emerald Gardens',
    area: 'Suburban',
    address: '12 Green Way, Suburban',
    description: 'Quiet, family-oriented residence surrounded by lush parks.',
    amenities: ['Private Park', 'Kids Club', 'Outdoor BBQ', 'Jogging Track'],
    images: ['https://picsum.photos/seed/b4/1200/800']
  },
  {
    id: 'b5',
    name: 'The Quartz',
    area: 'Uptown',
    address: '500 Diamond Ave, Uptown',
    description: 'Artsy, architectural masterpiece with bespoke finishes.',
    amenities: ['Art Gallery', 'Wine Cellar', 'Private Cinema', 'Library'],
    images: ['https://picsum.photos/seed/b5/1200/800']
  }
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
    images: ['https://picsum.photos/seed/nex1/1200/800', 'https://picsum.photos/seed/nex1-2/1200/800'],
    description: 'Experience the pinnacle of urban living in this sprawling penthouse. Featuring floor-to-ceiling windows, smart home integration, and a private elevator lobby.',
    status: 'published',
    ownerId: 'owner_1',
    views: 1240,
    createdAt: '2023-10-01T10:00:00Z'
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
    images: ['https://picsum.photos/seed/nex2/1200/800'],
    description: 'A sleek, open-concept loft designed for modern professionals. High ceilings and industrial chic finishes throughout.',
    status: 'published',
    ownerId: 'owner_1',
    views: 850,
    createdAt: '2023-10-05T14:30:00Z'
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
    images: ['https://picsum.photos/seed/nex3/1200/800'],
    description: 'Direct beach access and private salt-water pool. This villa offers the ultimate relaxation and privacy.',
    status: 'published',
    ownerId: 'owner_2',
    views: 620,
    createdAt: '2023-09-20T09:15:00Z'
  },
  {
    id: 'l4',
    title: 'Executive Studio in Financial District',
    price: 3200,
    type: 'rent',
    bedrooms: 1,
    bathrooms: 1,
    surface: 65,
    floor: 20,
    buildingId: 'b3',
    images: ['https://picsum.photos/seed/nex4/1200/800'],
    description: 'Compact yet efficient studio in the heart of the business hub. Perfect for a busy executive.',
    status: 'published',
    ownerId: 'owner_3',
    views: 410,
    createdAt: '2023-10-10T11:00:00Z'
  },
  {
    id: 'l5',
    title: 'Family Apartment near Emerald Park',
    price: 850000,
    type: 'sale',
    bedrooms: 3,
    bathrooms: 2,
    surface: 150,
    floor: 4,
    buildingId: 'b4',
    images: ['https://picsum.photos/seed/nex5/1200/800'],
    description: 'Spacious and bright family home with multiple balconies and park views.',
    status: 'published',
    ownerId: 'owner_4',
    views: 320,
    createdAt: '2023-10-12T16:45:00Z'
  },
  {
    id: 'l6',
    title: 'Artsy 2BR in The Quartz',
    price: 5500,
    type: 'rent',
    bedrooms: 2,
    bathrooms: 2,
    surface: 110,
    floor: 8,
    buildingId: 'b5',
    images: ['https://picsum.photos/seed/nex6/1200/800'],
    description: 'Unique layout with high-end designer finishes and a private library nook.',
    status: 'published',
    ownerId: 'owner_5',
    views: 290,
    createdAt: '2023-10-15T13:20:00Z'
  },
  {
    id: 'l7',
    title: 'Cozy 1BR in Suburban Peace',
    price: 1800,
    type: 'rent',
    bedrooms: 1,
    bathrooms: 1,
    surface: 55,
    floor: 2,
    buildingId: 'b4',
    images: ['https://picsum.photos/seed/nex7/1200/800'],
    description: 'Quiet 1-bedroom apartment away from the city noise. Extremely well-maintained.',
    status: 'published',
    ownerId: 'owner_4',
    views: 150,
    createdAt: '2023-10-18T08:00:00Z'
  },
  {
    id: 'l8',
    title: 'Premium Suite in Sky Plaza',
    price: 1200000,
    type: 'sale',
    bedrooms: 2,
    bathrooms: 2,
    surface: 130,
    floor: 25,
    buildingId: 'b3',
    images: ['https://picsum.photos/seed/nex8/1200/800'],
    description: 'High-floor suite with premium city views and full hotel-style amenities.',
    status: 'published',
    ownerId: 'owner_3',
    views: 580,
    createdAt: '2023-10-20T17:30:00Z'
  }
];

export const APARTMENTS: Apartment[] = [
  { id: 'a101', buildingId: 'b1', unitNumber: '4201', status: 'available', surface: 350, bedrooms: 4, bathrooms: 4.5, floor: 42 },
  { id: 'a102', buildingId: 'b1', unitNumber: '1505', status: 'available', surface: 120, bedrooms: 2, bathrooms: 2, floor: 15 },
  { id: 'a201', buildingId: 'b2', unitNumber: 'V-01', status: 'available', surface: 210, bedrooms: 3, bathrooms: 3, floor: 1 },
  { id: 'a301', buildingId: 'b3', unitNumber: '2004', status: 'available', surface: 65, bedrooms: 1, bathrooms: 1, floor: 20 },
];