"use client";

import Image from 'next/image';
import Link from 'next/link';
import { Listing, BUILDINGS } from '@/app/lib/mock-data';
import { Bed, Bath, Maximize, MapPin, Heart, ArrowUpRight, Sparkles } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface ListingCardProps {
  listing: Listing;
}

export function ListingCard({ listing }: ListingCardProps) {
  const building = BUILDINGS.find(b => b.id === listing.buildingId);
  
  return (
    <div className="group glass-card flex flex-col h-full relative overflow-hidden">
      <Link href={`/listings/${listing.id}`} className="block relative aspect-[4/3] overflow-hidden">
        <Image
          src={listing.images[0]}
          alt={listing.title}
          fill
          className="object-cover transition-transform duration-1000 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
        
        <div className="absolute top-6 left-6 flex flex-col gap-3">
          <Badge className="bg-white/10 backdrop-blur-2xl text-white border-white/20 uppercase tracking-[0.2em] text-[8px] font-black h-8 px-4 flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
            {listing.type === 'rent' ? 'LEASE' : 'OWN'}
          </Badge>
          {listing.price > 2000000 && (
            <Badge className="bg-primary/20 backdrop-blur-xl text-primary border-primary/30 uppercase tracking-[0.2em] text-[8px] font-black h-8 px-4 flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5" />
              ULTRA PREM
            </Badge>
          )}
        </div>
        
        <button className="absolute top-6 right-6 w-12 h-12 rounded-2xl glass-panel flex items-center justify-center text-white/60 hover:text-white transition-all group/fav active:scale-90 z-20 hover:bg-white/20">
          <Heart className="w-5 h-5 group-hover/fav:fill-primary group-hover/fav:text-primary transition-all" />
        </button>

        <div className="absolute bottom-6 left-6 right-6">
           <div className="flex items-baseline gap-2 text-white">
              <span className="text-4xl font-headline font-black tracking-tighter text-glow-primary">
                ${listing.price.toLocaleString()}
              </span>
              {listing.type === 'rent' && <span className="text-[10px] font-black uppercase tracking-widest opacity-60">/ MO</span>}
           </div>
        </div>
      </Link>
      
      <div className="p-10 flex flex-col flex-1">
        <div className="mb-10">
          <h3 className="text-2xl font-headline font-black text-white line-clamp-1 leading-tight mb-3 tracking-tighter">
            {listing.title}
          </h3>
          <div className="flex items-center gap-2 text-muted-foreground/60 text-[10px] font-black uppercase tracking-[0.2em]">
            <MapPin className="w-4 h-4 text-secondary/80" />
            <span className="truncate">{building?.name} • {building?.area}</span>
          </div>
        </div>
        
        <div className="mt-auto grid grid-cols-3 gap-8 py-8 border-y border-white/5">
          <div className="flex flex-col items-center gap-2">
            <span className="text-lg font-black text-white flex items-center gap-2">
              <Bed className="w-5 h-5 text-primary/40" /> {listing.bedrooms}
            </span>
            <span className="text-[9px] text-muted-foreground font-black uppercase tracking-widest">BEDS</span>
          </div>
          <div className="flex flex-col items-center gap-2 border-x border-white/5">
            <span className="text-lg font-black text-white flex items-center gap-2">
              <Bath className="w-5 h-5 text-primary/40" /> {Math.floor(listing.bathrooms)}
            </span>
            <span className="text-[9px] text-muted-foreground font-black uppercase tracking-widest">BATHS</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <span className="text-lg font-black text-white flex items-center gap-2">
              <Maximize className="w-5 h-5 text-primary/40" /> {listing.surface}
            </span>
            <span className="text-[9px] text-muted-foreground font-black uppercase tracking-widest">SQM</span>
          </div>
        </div>

        <Link href={`/listings/${listing.id}`} className="mt-10">
          <Button className="w-full h-16 rounded-2xl bg-white/5 hover:bg-primary text-white font-black text-[10px] uppercase tracking-[0.2em] group/btn flex items-center justify-center gap-4 transition-all border border-white/10 hover:border-primary shadow-lg shadow-black/20">
            ENTER ASSET
            <ArrowUpRight className="w-5 h-5 transition-all group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1" />
          </Button>
        </Link>
      </div>
    </div>
  );
}