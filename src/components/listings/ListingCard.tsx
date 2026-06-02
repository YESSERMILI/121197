"use client";

import Image from 'next/image';
import Link from 'next/link';
import { Listing, BUILDINGS } from '@/app/lib/mock-data';
import { MapPin, Heart, ArrowUpRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface ListingCardProps {
  listing: Listing;
}

export function ListingCard({ listing }: ListingCardProps) {
  const building = BUILDINGS.find(b => b.id === listing.buildingId);
  
  return (
    <div className="group bg-white border border-border/60 rounded-[32px] overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.03)] transition-all duration-500 hover:shadow-[0_40px_80px_rgba(0,0,0,0.08)] hover:-translate-y-2 flex flex-col h-full">
      <Link href={`/listings/${listing.id}`} className="block relative aspect-[4/3] overflow-hidden">
        <Image
          src={listing.images[0]}
          alt={listing.title}
          fill
          className="object-cover transition-transform duration-1000 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute top-5 left-5 flex gap-2">
          <Badge className="bg-white/90 backdrop-blur-md text-primary font-black uppercase tracking-widest text-[8px] border-none shadow-sm px-4 h-8 flex items-center rounded-lg">
            {listing.type === 'rent' ? 'FOR LEASE' : 'FOR SALE'}
          </Badge>
        </div>
        <button className="absolute top-5 right-5 w-10 h-10 rounded-xl bg-white/90 backdrop-blur-md flex items-center justify-center text-primary shadow-sm hover:bg-white transition-all active:scale-90">
          <Heart className="w-4 h-4" />
        </button>
      </Link>
      
      <div className="p-8 flex flex-col flex-1">
        <div className="mb-6">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-xl font-headline font-black text-primary line-clamp-1 leading-tight tracking-tight group-hover:text-secondary transition-colors">
              {listing.title}
            </h3>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground text-[9px] font-black uppercase tracking-widest">
            <MapPin className="w-3 h-3 text-secondary" />
            {building?.name} • {building?.area}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 py-6 border-y border-border/40 mt-auto">
          <div className="flex flex-col items-center gap-0.5">
            <span className="font-black text-primary text-base">{listing.bedrooms}</span>
            <span className="text-[8px] font-bold text-muted-foreground uppercase tracking-widest">Beds</span>
          </div>
          <div className="flex flex-col items-center gap-0.5 border-x border-border/40">
            <span className="font-black text-primary text-base">{Math.floor(listing.bathrooms)}</span>
            <span className="text-[8px] font-bold text-muted-foreground uppercase tracking-widest">Baths</span>
          </div>
          <div className="flex flex-col items-center gap-0.5">
            <span className="font-black text-primary text-base">{listing.surface}</span>
            <span className="text-[8px] font-bold text-muted-foreground uppercase tracking-widest">Sqm</span>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between gap-4">
          <div className="flex flex-col">
            <span className="text-2xl font-headline font-black text-primary tracking-tighter">
              ${listing.price.toLocaleString()}
            </span>
            {listing.type === 'rent' && <span className="text-[9px] font-black text-muted-foreground uppercase tracking-widest">Per Month</span>}
          </div>
          <Link href={`/listings/${listing.id}`}>
            <Button className="rounded-xl h-12 w-12 bg-primary text-white hover:bg-secondary transition-all shadow-lg shadow-primary/10">
              <ArrowUpRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
