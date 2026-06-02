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
    <div className="group bg-white border border-border/40 rounded-[2.5rem] overflow-hidden shadow-[0_15px_50px_rgba(0,0,0,0.04)] transition-all duration-700 hover:shadow-[0_40px_100px_rgba(0,0,0,0.1)] hover:-translate-y-2 flex flex-col h-full">
      <Link href={`/listings/${listing.id}`} className="block relative aspect-[5/4] overflow-hidden">
        <Image
          src={listing.images[0]}
          alt={listing.title}
          fill
          className="object-cover transition-transform duration-[2000ms] group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          data-ai-hint="luxury property"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        
        <div className="absolute top-6 left-6 flex gap-2">
          <Badge className="bg-white/95 backdrop-blur-xl text-primary font-black uppercase tracking-[0.2em] text-[8px] border-none shadow-xl px-5 h-9 flex items-center rounded-xl">
            {listing.type === 'rent' ? 'LEASE' : 'SALE'}
          </Badge>
        </div>
        
        <button className="absolute top-6 right-6 w-12 h-12 rounded-2xl bg-white/90 backdrop-blur-xl flex items-center justify-center text-primary shadow-xl hover:bg-white transition-all active:scale-90 group/heart">
          <Heart className="w-5 h-5 group-hover/heart:fill-red-500 group-hover/heart:text-red-500 transition-colors" />
        </button>

        <div className="absolute bottom-6 left-6 right-6 translate-y-12 group-hover:translate-y-0 transition-transform duration-500">
           <Button className="w-full bg-white/95 backdrop-blur-xl text-primary font-black uppercase tracking-widest text-[10px] h-12 rounded-xl border-none hover:bg-white shadow-2xl">
              View Presentation
           </Button>
        </div>
      </Link>
      
      <div className="p-10 flex flex-col flex-1">
        <div className="mb-8">
          <div className="flex justify-between items-start mb-3">
            <h3 className="text-2xl font-headline font-black text-primary line-clamp-1 leading-tight tracking-tighter group-hover:text-secondary transition-colors">
              {listing.title}
            </h3>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground text-[10px] font-black uppercase tracking-[0.2em]">
            <MapPin className="w-4 h-4 text-secondary" />
            {building?.name} • {building?.area}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6 py-8 border-y border-border/40 mt-auto">
          <div className="flex flex-col items-start gap-1">
            <div className="flex items-center gap-2">
               <Bed className="w-4 h-4 text-secondary/40" />
               <span className="font-black text-primary text-lg">{listing.bedrooms}</span>
            </div>
            <span className="text-[9px] font-black text-muted-foreground uppercase tracking-widest">Beds</span>
          </div>
          <div className="flex flex-col items-start gap-1 px-6 border-x border-border/40">
            <div className="flex items-center gap-2">
               <Bath className="w-4 h-4 text-secondary/40" />
               <span className="font-black text-primary text-lg">{Math.floor(listing.bathrooms)}</span>
            </div>
            <span className="text-[9px] font-black text-muted-foreground uppercase tracking-widest">Baths</span>
          </div>
          <div className="flex flex-col items-start gap-1">
            <div className="flex items-center gap-2">
               <Maximize className="w-4 h-4 text-secondary/40" />
               <span className="font-black text-primary text-lg">{listing.surface}</span>
            </div>
            <span className="text-[9px] font-black text-muted-foreground uppercase tracking-widest">Sqm</span>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between gap-6">
          <div className="flex flex-col">
            <span className="text-3xl font-headline font-black text-primary tracking-tighter leading-none">
              ${listing.price.toLocaleString()}
            </span>
            {listing.type === 'rent' && <span className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] mt-1">Per Month</span>}
          </div>
          <Link href={`/listings/${listing.id}`}>
            <Button className="rounded-2xl h-14 w-14 bg-primary text-white hover:bg-secondary transition-all shadow-2xl shadow-primary/10 hover:rotate-12">
              <ArrowUpRight className="w-6 h-6" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}