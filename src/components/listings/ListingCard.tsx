
"use client";

import Image from 'next/image';
import Link from 'next/link';
import { Listing, BUILDINGS } from '@/app/lib/mock-data';
import { Bed, Bath, Maximize, MapPin, Heart, ArrowUpRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface ListingCardProps {
  listing: Listing;
}

export function ListingCard({ listing }: ListingCardProps) {
  const building = BUILDINGS.find(b => b.id === listing.buildingId);
  
  return (
    <div className="group bg-white rounded-[24px] overflow-hidden border border-border/60 hover:border-primary/10 transition-all duration-500 hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] flex flex-col h-full relative">
      <Link href={`/listings/${listing.id}`} className="block relative aspect-[4/3] overflow-hidden bg-accent">
        <Image
          src={listing.images[0]}
          alt={listing.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          data-ai-hint="luxury apartment"
        />
        <div className="absolute top-4 left-4 flex gap-2">
          <Badge className="bg-white/90 backdrop-blur-md text-primary border-none shadow-sm uppercase tracking-widest text-[10px] font-black h-7 px-3">
            {listing.type === 'rent' ? 'For Rent' : 'For Sale'}
          </Badge>
          {listing.status === 'sold' && (
            <Badge variant="destructive" className="uppercase tracking-widest text-[10px] font-black h-7 px-3">Sold</Badge>
          )}
        </div>
        <button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-primary hover:bg-destructive hover:text-white transition-all shadow-sm">
          <Heart className="w-4 h-4" />
        </button>
      </Link>
      
      <div className="p-6 flex flex-col flex-1">
        <div className="mb-4">
          <div className="flex items-baseline gap-1.5 mb-2">
            <span className="text-2xl font-headline font-black text-primary tracking-tighter">
              ${listing.price.toLocaleString()}
            </span>
            {listing.type === 'rent' && <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">/mo</span>}
          </div>
          <h3 className="text-lg font-headline font-bold text-primary line-clamp-1 leading-tight group-hover:text-secondary transition-colors">
            {listing.title}
          </h3>
          <div className="flex items-center gap-1 text-muted-foreground text-sm mt-2 font-medium">
            <MapPin className="w-3.5 h-3.5 text-secondary" />
            <span className="truncate">{building?.name}, {building?.area}</span>
          </div>
        </div>
        
        <div className="mt-auto pt-5 border-t border-accent grid grid-cols-3 gap-2">
          <div className="flex flex-col items-center">
            <span className="text-sm font-black text-primary flex items-center gap-1.5">
              <Bed className="w-4 h-4 text-muted-foreground/40" /> {listing.bedrooms}
            </span>
            <span className="text-[10px] text-muted-foreground uppercase font-black tracking-widest mt-0.5">Beds</span>
          </div>
          <div className="flex flex-col items-center border-x border-accent">
            <span className="text-sm font-black text-primary flex items-center gap-1.5">
              <Bath className="w-4 h-4 text-muted-foreground/40" /> {listing.bathrooms}
            </span>
            <span className="text-[10px] text-muted-foreground uppercase font-black tracking-widest mt-0.5">Baths</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-sm font-black text-primary flex items-center gap-1.5">
              <Maximize className="w-4 h-4 text-muted-foreground/40" /> {listing.surface}
            </span>
            <span className="text-[10px] text-muted-foreground uppercase font-black tracking-widest mt-0.5">m²</span>
          </div>
        </div>

        <Link href={`/listings/${listing.id}`} className="mt-6">
          <Button className="w-full h-12 rounded-xl bg-accent hover:bg-primary hover:text-white text-primary font-bold group/btn flex items-center justify-center gap-2 transition-all">
            View Details
            <ArrowUpRight className="w-4 h-4 opacity-0 group-hover/btn:opacity-100 -translate-x-2 group-hover/btn:translate-x-0 transition-all" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
