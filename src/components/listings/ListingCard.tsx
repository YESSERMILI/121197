"use client";

import Image from 'next/image';
import Link from 'next/link';
import { Listing, BUILDINGS } from '@/app/lib/mock-data';
import { Bed, Bath, Maximize, MapPin, Heart } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface ListingCardProps {
  listing: Listing;
}

export function ListingCard({ listing }: ListingCardProps) {
  const building = BUILDINGS.find(b => b.id === listing.buildingId);
  
  return (
    <div className="group bg-white rounded-[20px] overflow-hidden border border-border hover:border-border/60 transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] flex flex-col h-full">
      <Link href={`/listings/${listing.id}`} className="block relative aspect-[4/3] overflow-hidden bg-accent">
        <Image
          src={listing.images[0]}
          alt={listing.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          <Badge className="bg-white/95 backdrop-blur-sm text-primary border-none shadow-sm uppercase tracking-widest text-[9px] font-bold h-6">
            {listing.type === 'rent' ? 'For Rent' : 'For Sale'}
          </Badge>
          {listing.status === 'sold' && (
            <Badge variant="destructive" className="uppercase tracking-widest text-[9px] font-bold h-6">Sold</Badge>
          )}
        </div>
        <button className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-primary hover:bg-secondary hover:text-white transition-all shadow-sm">
          <Heart className="w-3.5 h-3.5" />
        </button>
      </Link>
      
      <div className="p-5 flex flex-col flex-1">
        <div className="mb-3">
          <div className="flex items-baseline gap-1 mb-1">
            <span className="text-xl font-bold text-primary">
              ${listing.price.toLocaleString()}
            </span>
            {listing.type === 'rent' && <span className="text-xs font-medium text-muted-foreground">/ month</span>}
          </div>
          <h3 className="text-[15px] font-semibold text-primary line-clamp-1 leading-snug">
            {listing.title}
          </h3>
          <div className="flex items-center gap-1 text-muted-foreground text-xs mt-1">
            <MapPin className="w-3 h-3 text-muted-foreground/60" />
            <span className="truncate">{building?.name}, {building?.area}</span>
          </div>
        </div>
        
        <div className="mt-auto pt-4 border-t border-accent grid grid-cols-3 gap-2">
          <div className="flex flex-col items-center">
            <span className="text-xs font-bold text-primary flex items-center gap-1">
              <Bed className="w-3 h-3 text-secondary" /> {listing.bedrooms}
            </span>
            <span className="text-[9px] text-muted-foreground uppercase font-bold tracking-tighter">Beds</span>
          </div>
          <div className="flex flex-col items-center border-x border-accent">
            <span className="text-xs font-bold text-primary flex items-center gap-1">
              <Bath className="w-3 h-3 text-secondary" /> {listing.bathrooms}
            </span>
            <span className="text-[9px] text-muted-foreground uppercase font-bold tracking-tighter">Baths</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-xs font-bold text-primary flex items-center gap-1">
              <Maximize className="w-3 h-3 text-secondary" /> {listing.surface}
            </span>
            <span className="text-[9px] text-muted-foreground uppercase font-bold tracking-tighter">m²</span>
          </div>
        </div>
      </div>
    </div>
  );
}