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
    <div className="group bg-white border border-border/60 rounded-[2.5rem] overflow-hidden shadow-[0_10px_40px_rgba(0,0,0,0.03)] transition-all duration-500 hover:shadow-[0_40px_80px_rgba(0,0,0,0.08)] hover:-translate-y-2 flex flex-col h-full">
      <Link href={`/listings/${listing.id}`} className="block relative aspect-[4/3] overflow-hidden">
        <Image
          src={listing.images[0]}
          alt={listing.title}
          fill
          className="object-cover transition-transform duration-1000 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute top-6 left-6 flex gap-2">
          <Badge className="bg-white/90 backdrop-blur-md text-primary font-black uppercase tracking-widest text-[8px] border-none shadow-sm px-4 h-8 flex items-center">
            {listing.type === 'rent' ? 'FOR LEASE' : 'FOR SALE'}
          </Badge>
        </div>
        <button className="absolute top-6 right-6 w-11 h-11 rounded-2xl bg-white/90 backdrop-blur-md flex items-center justify-center text-primary shadow-sm hover:bg-white transition-all active:scale-90">
          <Heart className="w-5 h-5" />
        </button>
      </Link>
      
      <div className="p-10 flex flex-col flex-1">
        <div className="mb-8">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-2xl font-headline font-black text-primary line-clamp-1 leading-tight tracking-tight group-hover:text-secondary transition-colors">
              {listing.title}
            </h3>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground text-[10px] font-black uppercase tracking-widest">
            <MapPin className="w-3.5 h-3.5 text-secondary" />
            {building?.name} • {building?.area}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 py-8 border-y border-border/40 mt-auto">
          <div className="flex flex-col items-center gap-1">
            <span className="font-black text-primary text-lg">{listing.bedrooms}</span>
            <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">Beds</span>
          </div>
          <div className="flex flex-col items-center gap-1 border-x border-border/40">
            <span className="font-black text-primary text-lg">{Math.floor(listing.bathrooms)}</span>
            <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">Baths</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <span className="font-black text-primary text-lg">{listing.surface}</span>
            <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">Sqm</span>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between gap-4">
          <div className="flex flex-col">
            <span className="text-3xl font-headline font-black text-primary tracking-tighter">
              ${listing.price.toLocaleString()}
            </span>
            {listing.type === 'rent' && <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Per Month</span>}
          </div>
          <Link href={`/listings/${listing.id}`}>
            <Button className="rounded-2xl h-14 w-14 bg-primary text-white hover:bg-secondary transition-all shadow-xl shadow-primary/10">
              <ArrowUpRight className="w-6 h-6" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
