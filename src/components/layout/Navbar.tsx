
"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Home, Search, Heart, PlusCircle, UserCircle } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

export function Navbar() {
  const pathname = usePathname();

  const navItems = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Properties', href: '/properties', icon: Search },
    { name: 'Buildings', href: '/buildings', icon: Search },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-white font-headline text-xl font-bold">N</span>
          </div>
          <span className="text-2xl font-headline font-bold text-white tracking-tight">NexKey</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-accent",
                pathname === item.href ? "text-accent" : "text-muted-foreground"
              )}
            >
              {item.name}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <Link href="/dashboard/create">
            <Button variant="outline" size="sm" className="hidden sm:flex gap-2 rounded-full">
              <PlusCircle className="w-4 h-4" />
              Create Listing
            </Button>
          </Link>
          <Link href="/auth">
            <Button size="sm" className="rounded-full bg-primary hover:bg-primary/90 text-white font-medium">
              Sign In
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
