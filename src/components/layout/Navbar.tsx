
"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Search, PlusCircle, User, Menu, MapPin } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';

export function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-border h-[72px] flex items-center">
      <div className="max-w-[1440px] w-full mx-auto px-4 md:px-6 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center">
            <span className="text-white font-headline text-xl font-bold">N</span>
          </div>
          <span className="text-2xl font-headline font-extrabold text-primary tracking-tighter hidden sm:block">NexKey</span>
        </Link>

        {/* Global Search Bar - Desktop Center */}
        <div className="hidden md:flex flex-1 max-w-xl relative group mx-8">
          <div className="absolute inset-0 bg-accent/20 blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity" />
          <div className="relative w-full h-12 flex items-center bg-accent rounded-2xl border border-transparent focus-within:border-primary/10 px-4 gap-3 transition-all">
            <Search className="w-5 h-5 text-muted-foreground" />
            <Input 
              placeholder="Search location, building, or area..." 
              className="flex-1 bg-transparent border-none focus-visible:ring-0 text-sm font-medium h-full p-0 shadow-none"
            />
            <div className="h-6 w-[1px] bg-border mx-1" />
            <button className="flex items-center gap-1.5 text-xs font-bold text-muted-foreground hover:text-primary transition-colors whitespace-nowrap px-2">
              <MapPin className="w-3.5 h-3.5" />
              Area
            </button>
          </div>
        </div>

        {/* Desktop Actions */}
        <div className="flex items-center gap-3">
          <Link href="/dashboard/create" className="hidden lg:block">
            <Button variant="ghost" className="rounded-xl gap-2 text-sm font-semibold h-11 px-5 border border-transparent hover:border-border hover:bg-accent">
              <PlusCircle className="w-4 h-4 text-secondary" />
              List Property
            </Button>
          </Link>
          <div className="h-6 w-[1px] bg-border mx-1 hidden lg:block" />
          <Link href="/auth">
            <Button className="rounded-xl h-11 px-8 bg-primary text-white font-bold text-sm shadow-lg shadow-primary/5 hover:opacity-90 transition-opacity">
              Sign In
            </Button>
          </Link>
          <Button variant="ghost" size="icon" className="md:hidden rounded-xl h-11 w-11 hover:bg-accent">
            <Menu className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </nav>
  );
}
