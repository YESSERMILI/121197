"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Search, LogOut, Menu, Command } from 'lucide-react';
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
  const isAdmin = pathname.startsWith('/admin');

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-20 bg-white/90 backdrop-blur-md border-b border-slate-100 px-6 md:px-12 flex items-center justify-between">
      <div className="flex items-center gap-8 flex-1">
        <Link href={isOwner ? "/dashboard" : (isAdmin ? "/admin" : "/listings")} className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-primary text-white rounded-xl flex items-center justify-center group-hover:bg-secondary transition-colors">
            <Command className="w-6 h-6" />
          </div>
          <span className="text-xl font-headline font-bold text-primary tracking-tight">NexKey</span>
        </Link>

        {!isOwner && !isAdmin && (
          <div className="hidden md:flex flex-1 max-w-md relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search properties..." 
              className="pl-11 h-11 bg-slate-50 border-none rounded-xl focus-visible:ring-1 focus-visible:ring-secondary/20 font-medium"
              onChange={(e) => onSearch?.(e.target.value)}
            />
          </div>
        )}
      </div>

      <div className="flex items-center gap-6">
        <div className="hidden sm:flex flex-col items-end mr-2">
          <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">
            {isAdmin ? 'System Root' : (isOwner ? 'Property Manager' : 'NexKey Visitor')}
          </span>
          <span className="text-xs font-bold text-primary">Palm Group</span>
        </div>
        
        <Button 
          onClick={handleLogout}
          variant="ghost"
          className="rounded-xl h-10 px-4 text-primary hover:text-destructive hover:bg-destructive/5 font-bold text-[10px] uppercase tracking-widest gap-2"
        >
          <LogOut className="w-4 h-4" />
          <span className="hidden lg:inline">Logout</span>
        </Button>
        
        <div className="md:hidden">
          <Menu className="w-6 h-6 text-primary" />
        </div>
      </div>
    </nav>
  );
}
