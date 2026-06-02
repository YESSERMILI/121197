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
    <div className="group premium-card flex flex-col h-full relative border-border/40 hover:border-primary/20">
      <Link href={`/listings/${listing.id}`} className="block relative aspect-[4/3] overflow-hidden bg-accent/30">
        <Image
          src={listing.images[0]}
          alt={listing.title}
          fill
          className="object-cover transition-transform duration-1000 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          data-ai-hint="luxury property"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
        
        <div className="absolute top-6 left-6 flex flex-col gap-2">
          <Badge className="bg-white/95 backdrop-blur-xl text-primary border-none shadow-xl uppercase tracking-[0.2em] text-[8px] font-black h-8 px-4 flex items-center gap-2">
            <div className="w-1 h-1 rounded-full bg-secondary" />
            {listing.type === 'rent' ? 'For Rent' : 'For Sale'}
          </Badge>
          {listing.price > 2000000 && (
            <Badge className="bg-primary/90 backdrop-blur-xl text-white border-none shadow-xl uppercase tracking-[0.2em] text-[8px] font-black h-8 px-4 flex items-center gap-2">
              <Sparkles className="w-3 h-3 text-secondary" />
              Premium
            </Badge>
          )}
        </div>
        
        <button className="absolute top-6 right-6 w-12 h-12 rounded-[1rem] bg-white/90 backdrop-blur-xl flex items-center justify-center text-primary hover:bg-destructive hover:text-white transition-all shadow-xl group/fav active:scale-90">
          <Heart className="w-5 h-5 group-hover/fav:fill-current" />
        </button>

        <div className="absolute bottom-6 left-6 right-6">
           <div className="flex items-baseline gap-2 text-white">
              <span className="text-3xl font-headline font-black tracking-tighter shadow-black drop-shadow-lg">
                ${listing.price.toLocaleString()}
              </span>
              {listing.type === 'rent' && <span className="text-[10px] font-black uppercase tracking-widest opacity-80">/ month</span>}
           </div>
        </div>
      </Link>
      
      <div className="p-8 flex flex-col flex-1">
        <div className="mb-8">
          <h3 className="text-xl font-headline font-black text-primary line-clamp-1 leading-tight group-hover:text-secondary transition-colors mb-3">
            {listing.title}
          </h3>
          <div className="flex items-center gap-2 text-muted-foreground/80 text-xs font-black uppercase tracking-widest">
            <MapPin className="w-3.5 h-3.5 text-secondary" />
            <span className="truncate">{building?.name} • {building?.area}</span>
          </div>
        </div>
        
        <div className="mt-auto grid grid-cols-3 gap-6 py-6 border-y border-border/40">
          <div className="flex flex-col items-center gap-1">
            <span className="text-sm font-black text-primary flex items-center gap-2">
              <Bed className="w-4 h-4 text-secondary/40" /> {listing.bedrooms}
            </span>
            <span className="text-[9px] text-muted-foreground font-black uppercase tracking-widest">Beds</span>
          </div>
          <div className="flex flex-col items-center gap-1 border-x border-border/40">
            <span className="text-sm font-black text-primary flex items-center gap-2">
              <Bath className="w-4 h-4 text-secondary/40" /> {Math.floor(listing.bathrooms)}
            </span>
            <span className="text-[9px] text-muted-foreground font-black uppercase tracking-widest">Baths</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <span className="text-sm font-black text-primary flex items-center gap-2">
              <Maximize className="w-4 h-4 text-secondary/40" /> {listing.surface}
            </span>
            <span className="text-[9px] text-muted-foreground font-black uppercase tracking-widest">m²</span>
          </div>
        </div>

        <Link href={`/listings/${listing.id}`} className="mt-8">
          <Button className="w-full h-14 rounded-[1.25rem] bg-accent/50 hover:bg-primary hover:text-white text-primary font-black text-[10px] uppercase tracking-[0.2em] group/btn flex items-center justify-center gap-3 transition-all border border-transparent hover:border-primary">
            Analyze Details
            <ArrowUpRight className="w-4 h-4 transition-all group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1" />
          </Button>
        </Link>
      </div>
    </div>
  );
}