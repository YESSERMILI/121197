"use client";

import Image from 'next/image';
import Link from 'next/link';
import { Listing, BUILDINGS } from '@/app/lib/mock-data';
import { MapPin, Heart, ArrowUpRight, Bed, Bath, Maximize } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface ListingCardProps {
  listing: Listing;
}

export function ListingCard({ listing }: ListingCardProps) {
  const building = BUILDINGS.find(b => b.id === listing.buildingId);
  
  return (
    <div className="group bg-white border border-slate-100 rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col h-full">
      <Link href={`/listings/${listing.id}`} className="block relative aspect-[4/3] overflow-hidden">
        <Image
          src={listing.images[0]}
          alt={listing.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute top-5 left-5">
          <Badge className="bg-white/95 text-primary font-bold uppercase tracking-widest text-[8px] border-none px-4 h-7 flex items-center rounded-full shadow-md">
            {listing.type === 'rent' ? 'LEASE' : 'SALE'}
          </Badge>
        </div>
        <button className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/90 flex items-center justify-center text-primary shadow-md hover:bg-white transition-all group/heart backdrop-blur-sm">
          <Heart className="w-4 h-4 group-hover/heart:fill-red-500 group-hover/heart:text-red-500 transition-colors" />
        </button>
      </Link>
      
      <div className="p-8 flex flex-col flex-1">
        <div className="mb-6">
          <h3 className="text-xl font-bold text-primary line-clamp-1 group-hover:text-secondary transition-colors tracking-tight">
            {listing.title}
          </h3>
          <div className="flex items-center gap-1.5 text-muted-foreground text-[10px] font-bold uppercase tracking-[0.1em] mt-2">
            <MapPin className="w-3.5 h-3.5 text-secondary" />
            {building?.name}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 py-6 border-y border-slate-50 mt-auto">
          <div className="flex flex-col items-center">
            <Bed className="w-4 h-4 text-muted-foreground/40 mb-2" />
            <span className="font-bold text-sm text-primary">{listing.bedrooms} BR</span>
          </div>
          <div className="flex flex-col items-center border-x border-slate-50">
            <Bath className="w-4 h-4 text-muted-foreground/40 mb-2" />
            <span className="font-bold text-sm text-primary">{Math.floor(listing.bathrooms)} BA</span>
          </div>
          <div className="flex flex-col items-center">
            <Maximize className="w-4 h-4 text-muted-foreground/40 mb-2" />
            <span className="font-bold text-sm text-primary">{listing.surface} m²</span>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-2xl font-black text-primary tracking-tight">
              ${listing.price.toLocaleString()}
            </span>
            {listing.type === 'rent' && <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest mt-1">Per Month</span>}
          </div>
          <Link href={`/listings/${listing.id}`}>
            <Button size="icon" className="rounded-2xl h-12 w-12 bg-primary text-white hover:bg-secondary transition-all shadow-lg shadow-primary/10">
              <ArrowUpRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
