"use client";

import Link from 'next/link';
import { Home, Search, Heart, LayoutDashboard, User, ShieldAlert } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

export function MobileNav() {
  const pathname = usePathname();

  if (pathname === '/') return null;

  const isAdmin = pathname.startsWith('/admin');
  const isOwner = pathname.startsWith('/dashboard');

  const visitorItems = [
    { icon: Search, label: 'Market', href: '/listings' },
    { icon: Heart, label: 'Saved', href: '/listings' },
    { icon: User, label: 'Profile', href: '/listings' },
  ];

  const ownerItems = [
    { icon: LayoutDashboard, label: 'Stats', href: '/dashboard' },
    { icon: Search, label: 'Market', href: '/listings' },
    { icon: User, label: 'Account', href: '/dashboard' },
  ];

  const adminItems = [
    { icon: ShieldAlert, label: 'Admin', href: '/admin' },
    { icon: Search, label: 'Market', href: '/listings' },
    { icon: User, label: 'Users', href: '/admin' },
  ];

  const items = isAdmin ? adminItems : (isOwner ? ownerItems : visitorItems);

  return (
    <div className="lg:hidden fixed bottom-8 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-sm">
      <div className="bg-white/95 backdrop-blur-xl border border-border/50 px-8 h-20 flex items-center justify-between shadow-[0_25px_60px_rgba(0,0,0,0.1)] rounded-[2.5rem]">
        {items.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link 
              key={item.label} 
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center gap-1.5 transition-all",
                isActive ? "text-secondary" : "text-muted-foreground opacity-60 hover:opacity-100"
              )}
            >
              <item.icon className={cn(
                "w-5 h-5",
                isActive ? "stroke-[3px]" : ""
              )} />
              <span className="text-[9px] font-black uppercase tracking-widest">
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
