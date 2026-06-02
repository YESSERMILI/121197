
"use client";

import Image from 'next/image';
import Link from 'next/link';
import { Listing, BUILDINGS } from '@/app/lib/mock-data';
import { Bed, Bath, Maximize, MapPin, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface ListingCardProps {
  listing: Listing;
}

export function ListingCard({ listing }: ListingCardProps) {
  const building = BUILDINGS.find(b => b.id === listing.buildingId);
  
  return (
    <div className="group bg-card rounded-[20px] overflow-hidden border border-white/5 hover:border-white/10 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/5">
      <Link href={`/listings/${listing.id}`} className="block relative aspect-[4/3] overflow-hidden">
        <Image
          src={listing.images[0]}
          alt={listing.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-4 left-4 flex gap-2">
          <Badge className="bg-background/80 backdrop-blur-md text-white border-none uppercase tracking-widest text-[10px]">
            {listing.type}
          </Badge>
          {listing.status === 'sold' && (
            <Badge variant="destructive" className="uppercase tracking-widest text-[10px]">Sold</Badge>
          )}
        </div>
        <button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-background/50 backdrop-blur-sm flex items-center justify-center text-white hover:bg-primary transition-colors">
          <Heart className="w-4 h-4" />
        </button>
      </Link>
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <span className="text-2xl font-headline font-bold text-accent">
            ${listing.price.toLocaleString()}
            {listing.type === 'rent' && <span className="text-sm font-normal text-muted-foreground ml-1">/ mo</span>}
          </span>
        </div>
        
        <h3 className="text-lg font-headline font-semibold text-white truncate mb-1">
          {listing.title}
        </h3>
        
        <div className="flex items-center gap-1 text-muted-foreground text-sm mb-4">
          <MapPin className="w-3.5 h-3.5" />
          <span>{building?.name}, {building?.area}</span>
        </div>
        
        <div className="grid grid-cols-3 gap-4 border-t border-white/5 pt-4">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Bed className="w-4 h-4 text-primary" />
            <span className="text-xs font-medium">{listing.bedrooms} Beds</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Bath className="w-4 h-4 text-primary" />
            <span className="text-xs font-medium">{listing.bathrooms} Baths</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Maximize className="w-4 h-4 text-primary" />
            <span className="text-xs font-medium">{listing.surface} m²</span>
          </div>
        </div>
      </div>
      
      <div className="px-6 pb-6">
        <Link href={`/listings/${listing.id}`}>
          <Button className="w-full rounded-xl bg-secondary hover:bg-primary hover:text-white transition-all duration-300">
            View Details
          </Button>
        </Link>
      </div>
    </div>
  );
}
