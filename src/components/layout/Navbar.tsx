"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Search, LogOut, Menu, MapPin, Command, ChevronRight } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';
import { Input } from '@/components/ui/input';

interface NavbarProps {
  onSearch?: (query: string) => void;
}

export function Navbar({ onSearch }: NavbarProps) {
  const pathname = usePathname();
  const router = useRouter();

  if (pathname === '/') return null;

  const handleLogout = () => router.push('/');
  const isOwner = pathname.startsWith('/dashboard');

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-[80px] flex items-center bg-white/80 backdrop-blur-xl border-b border-border/50">
      <div className="max-w-7xl w-full mx-auto px-4 md:px-8 flex items-center justify-between gap-10">
        <Link href={isOwner ? "/dashboard" : "/listings"} className="flex items-center gap-3 shrink-0 group">
          <div className="w-11 h-11 bg-primary text-white rounded-xl flex items-center justify-center group-hover:rotate-6 transition-transform">
            <Command className="w-6 h-6" />
          </div>
          <div className="hidden sm:block">
            <span className="text-xl font-headline font-black text-primary tracking-tighter block leading-none">NexKey</span>
            <span className="text-[8px] font-black uppercase tracking-[0.4em] text-muted-foreground mt-1 block">Portal</span>
          </div>
        </Link>

        {!isOwner && (
          <div className="hidden lg:flex flex-1 max-w-xl relative">
            <div className="w-full h-12 flex items-center bg-accent/50 rounded-2xl px-6 gap-4 border border-transparent focus-within:border-secondary/20 transition-all">
              <Search className="w-4 h-4 text-muted-foreground" />
              <Input 
                placeholder="Search location, building, or type..." 
                className="flex-1 bg-transparent border-none focus-visible:ring-0 text-sm font-bold shadow-none p-0 h-full"
                onChange={(e) => onSearch?.(e.target.value)}
              />
            </div>
          </div>
        )}

        <div className="flex items-center gap-4">
          <Button 
            onClick={handleLogout}
            variant="ghost"
            className="rounded-xl h-12 px-6 text-primary hover:text-destructive font-black text-[10px] uppercase tracking-widest gap-2 transition-all"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden md:inline">Logout</span>
          </Button>
          <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center lg:hidden">
            <Menu className="w-6 h-6 text-primary" />
          </div>
        </div>
      </div>
    </nav>
  );
}
