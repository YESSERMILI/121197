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
    <div className="group bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full">
      <Link href={`/listings/${listing.id}`} className="block relative aspect-[4/3] overflow-hidden">
        <Image
          src={listing.images[0]}
          alt={listing.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute top-4 left-4">
          <Badge className="bg-white/95 text-primary font-bold uppercase tracking-widest text-[8px] border-none px-3 h-6 flex items-center rounded-lg shadow-sm">
            {listing.type === 'rent' ? 'LEASE' : 'SALE'}
          </Badge>
        </div>
        <button className="absolute top-4 right-4 w-9 h-9 rounded-xl bg-white/90 flex items-center justify-center text-primary shadow-sm hover:bg-white transition-all group/heart">
          <Heart className="w-4 h-4 group-hover/heart:fill-red-500 group-hover/heart:text-red-500 transition-colors" />
        </button>
      </Link>
      
      <div className="p-6 flex flex-col flex-1">
        <div className="mb-4">
          <h3 className="text-lg font-bold text-primary line-clamp-1 group-hover:text-secondary transition-colors">
            {listing.title}
          </h3>
          <div className="flex items-center gap-1.5 text-muted-foreground text-[10px] font-bold uppercase tracking-wider mt-1">
            <MapPin className="w-3 h-3" />
            {building?.name}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 py-4 border-y border-slate-50 mt-auto">
          <div className="flex items-center gap-1.5">
            <Bed className="w-3.5 h-3.5 text-muted-foreground/50" />
            <span className="font-bold text-sm text-primary">{listing.bedrooms}</span>
          </div>
          <div className="flex items-center gap-1.5 px-2 border-x border-slate-50">
            <Bath className="w-3.5 h-3.5 text-muted-foreground/50" />
            <span className="font-bold text-sm text-primary">{Math.floor(listing.bathrooms)}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Maximize className="w-3.5 h-3.5 text-muted-foreground/50" />
            <span className="font-bold text-sm text-primary">{listing.surface}</span>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-xl font-bold text-primary tracking-tight">
              ${listing.price.toLocaleString()}
            </span>
            {listing.type === 'rent' && <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest mt-0.5">/ Month</span>}
          </div>
          <Link href={`/listings/${listing.id}`}>
            <Button size="icon" className="rounded-xl h-10 w-10 bg-primary text-white hover:bg-secondary transition-all">
              <ArrowUpRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}