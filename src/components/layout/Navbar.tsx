"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Search, PlusCircle, LogOut, Menu, MapPin, User, LayoutDashboard, ChevronRight } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';

interface NavbarProps {
  onSearch?: (query: string) => void;
}

export function Navbar({ onSearch }: NavbarProps) {
  const pathname = usePathname();
  const router = useRouter();

  if (pathname === '/') return null;

  const handleLogout = () => router.push('/');
  const isAdmin = pathname.startsWith('/admin');
  const isOwner = pathname.startsWith('/dashboard');

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-2xl border-b border-border/40 h-[72px] flex items-center">
      <div className="max-w-[1440px] w-full mx-auto px-4 md:px-6 flex items-center justify-between gap-6">
        {/* Logo */}
        <Link href={isAdmin ? "/admin" : (isOwner ? "/dashboard" : "/listings")} className="flex items-center gap-3 shrink-0 group">
          <div className="w-10 h-10 bg-primary rounded-[1rem] flex items-center justify-center group-hover:scale-105 transition-transform shadow-lg shadow-primary/10">
            <span className="text-white font-headline text-xl font-bold">N</span>
          </div>
          <div className="hidden sm:block">
            <span className="text-2xl font-headline font-black text-primary tracking-tighter leading-none block">NexKey</span>
            <span className="text-[8px] font-black uppercase tracking-[0.4em] text-muted-foreground/60 block mt-0.5">ESTATE PORTAL</span>
          </div>
        </Link>

        {/* Global Search Bar - Enhanced */}
        <div className="hidden md:flex flex-1 max-w-2xl relative group mx-4">
          <div className="relative w-full h-12 flex items-center bg-accent/40 rounded-[1.25rem] border border-transparent focus-within:border-primary/10 focus-within:bg-white focus-within:shadow-xl focus-within:shadow-primary/5 px-6 gap-4 transition-all duration-300">
            <Search className="w-4 h-4 text-muted-foreground/60 group-focus-within:text-primary transition-colors" />
            <Input 
              placeholder="Search by building, area, or keywords..." 
              className="flex-1 bg-transparent border-none focus-visible:ring-0 text-sm font-bold h-full p-0 shadow-none placeholder:text-muted-foreground/40 placeholder:font-bold"
              onChange={(e) => onSearch?.(e.target.value)}
            />
            <div className="h-4 w-[1px] bg-border/40 mx-2" />
            <button className="flex items-center gap-2 text-[9px] font-black text-muted-foreground/60 hover:text-primary transition-all uppercase tracking-widest">
              <MapPin className="w-3 h-3" />
              Areas
              <ChevronRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
            </button>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          {isOwner && (
            <Link href="/dashboard/create" className="hidden lg:block">
              <Button variant="ghost" className="rounded-2xl gap-2 text-xs font-black uppercase tracking-widest h-12 px-6 border border-transparent hover:border-border/60 hover:bg-accent/40 transition-all">
                <PlusCircle className="w-4 h-4 text-secondary" />
                List Property
              </Button>
            </Link>
          )}
          
          <div className="h-6 w-[1px] bg-border/40 mx-2 hidden lg:block" />
          
          <Button 
            onClick={handleLogout}
            variant="ghost"
            className="rounded-2xl h-12 px-6 text-destructive font-black text-[10px] uppercase tracking-[0.2em] hover:bg-destructive/5 gap-3 transition-all"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </Button>

          <div className="w-10 h-10 rounded-full bg-accent/60 flex items-center justify-center md:hidden">
            <Menu className="w-5 h-5 text-primary" />
          </div>
        </div>
      </div>
    </nav>
  );
}