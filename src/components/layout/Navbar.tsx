"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Search, PlusCircle, User, Menu } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';

export function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border h-[72px] flex items-center">
      <div className="max-w-[1440px] w-full mx-auto px-4 md:px-6 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-white font-headline text-lg font-bold">N</span>
          </div>
          <span className="text-xl font-headline font-bold text-primary tracking-tight hidden sm:block">NexKey</span>
        </Link>

        {/* Global Search Bar - Desktop Center */}
        <div className="hidden md:flex flex-1 max-w-xl relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
          <Input 
            placeholder="Search location, building, or area..." 
            className="w-full h-11 pl-10 bg-accent border-none rounded-xl focus-visible:ring-1 focus-visible:ring-primary/20 transition-all"
          />
        </div>

        {/* Desktop Actions */}
        <div className="flex items-center gap-3">
          <Link href="/dashboard/create" className="hidden lg:block">
            <Button variant="ghost" className="rounded-full gap-2 text-sm font-medium">
              <PlusCircle className="w-4 h-4" />
              List Property
            </Button>
          </Link>
          <div className="h-4 w-[1px] bg-border mx-1 hidden lg:block" />
          <Link href="/auth">
            <Button variant="outline" className="rounded-full h-10 px-6 border-border hover:bg-accent font-medium text-sm">
              Sign In
            </Button>
          </Link>
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </nav>
  );
}