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
    images: ['https://picsum.photos/seed/nexkey1/1200/800', 'https://picsum.photos/seed/nexkey1-2/1200/800'],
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
    images: ['https://picsum.photos/seed/nexkey2/1200/800'],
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
    images: ['https://picsum.photos/seed/nexkey3/1200/800'],
    description: 'Direct beach access and private salt-water pool. This villa offers the ultimate relaxation and privacy.',
    status: 'published',
    ownerId: 'owner_2',
    views: 620,
    createdAt: '2023-09-20T09:15:00Z'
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
    status: 'published',
    ownerId: 'owner_2',
    views: 410,
    createdAt: '2023-10-10T11:00:00Z'
  },
  {
    id: 'l5',
    title: 'Executive Suite in Skyline Plaza',
    price: 1200000,
    type: 'sale',
    bedrooms: 2,
    bathrooms: 2,
    surface: 130,
    floor: 25,
    buildingId: 'b3',
    images: ['https://picsum.photos/seed/nexkey5/1200/800'],
    description: 'Premium unit with high-speed fiber connectivity and 24/7 building management services.',
    status: 'published',
    ownerId: 'owner_3',
    views: 580,
    createdAt: '2023-10-15T12:00:00Z'
  },
  {
    id: 'l6',
    title: 'Modern Studio in Financial Center',
    price: 3500,
    type: 'rent',
    bedrooms: 1,
    bathrooms: 1,
    surface: 75,
    floor: 12,
    buildingId: 'b3',
    images: ['https://picsum.photos/seed/nexkey6/1200/800'],
    description: 'Sleek, automated living in the heart of the business district. Ideal for urban professionals.',
    status: 'published',
    ownerId: 'owner_3',
    views: 320,
    createdAt: '2023-10-18T09:30:00Z'
  },
  {
    id: 'l7',
    title: 'Artsy 2BR in The Quartz',
    price: 950000,
    type: 'sale',
    bedrooms: 2,
    bathrooms: 2,
    surface: 115,
    floor: 8,
    buildingId: 'b5',
    images: ['https://picsum.photos/seed/nexkey7/1200/800'],
    description: 'Unique floor plan with designer finishes and integrated smart lighting systems.',
    status: 'published',
    ownerId: 'owner_4',
    views: 450,
    createdAt: '2023-10-20T15:45:00Z'
  },
  {
    id: 'l8',
    title: 'Family Garden Unit in Emerald',
    price: 5200,
    type: 'rent',
    bedrooms: 3,
    bathrooms: 2.5,
    surface: 165,
    floor: 1,
    buildingId: 'b4',
    images: ['https://picsum.photos/seed/nexkey8/1200/800'],
    description: 'Large terrace opening directly into the building\'s private park and walking trails.',
    status: 'published',
    ownerId: 'owner_4',
    views: 290,
    createdAt: '2023-10-22T11:15:00Z'
  },
  {
    id: 'l9',
    title: 'Skyline Terrace Penthouse',
    price: 5200000,
    type: 'sale',
    bedrooms: 4,
    bathrooms: 4,
    surface: 420,
    floor: 50,
    buildingId: 'b1',
    images: ['https://picsum.photos/seed/nexkey9/1200/800'],
    description: 'Unrivaled views of the entire coastline from your private 100m² rooftop terrace.',
    status: 'published',
    ownerId: 'owner_1',
    views: 1800,
    createdAt: '2023-10-25T16:20:00Z'
  },
  {
    id: 'l10',
    title: 'Minimalist 1BR in Uptown',
    price: 2800,
    type: 'rent',
    bedrooms: 1,
    bathrooms: 1,
    surface: 60,
    floor: 5,
    buildingId: 'b5',
    images: ['https://picsum.photos/seed/nexkey10/1200/800'],
    description: 'Clean lines and premium appliances in this boutique residence. Perfect for solo living.',
    status: 'published',
    ownerId: 'owner_5',
    views: 210,
    createdAt: '2023-10-28T10:00:00Z'
  }
];

export const APARTMENTS: Apartment[] = [
  { id: 'a101', buildingId: 'b1', unitNumber: '4201', status: 'available', surface: 350, bedrooms: 4, bathrooms: 4.5, floor: 42 },
  { id: 'a102', buildingId: 'b1', unitNumber: '1505', status: 'available', surface: 120, bedrooms: 2, bathrooms: 2, floor: 15 },
  { id: 'a201', buildingId: 'b2', unitNumber: 'V-01', status: 'available', surface: 210, bedrooms: 3, bathrooms: 3, floor: 1 },
  { id: 'a301', buildingId: 'b3', unitNumber: '2004', status: 'available', surface: 65, bedrooms: 1, bathrooms: 1, floor: 20 },
  { id: 'a401', buildingId: 'b4', unitNumber: 'G-12', status: 'available', surface: 165, bedrooms: 3, bathrooms: 2.5, floor: 1 },
];