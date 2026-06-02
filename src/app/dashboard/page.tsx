
import { Navbar } from '@/components/layout/Navbar';
import { LISTINGS } from '@/app/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Eye, MessageSquare, TrendingUp, Plus, LayoutDashboard, ChevronRight } from 'lucide-react';
import Link from 'next/link';

export default function OwnerDashboard() {
  const stats = [
    { label: 'Total Listings', val: '4', icon: LayoutDashboard, color: 'text-primary' },
    { label: 'Total Leads', val: '28', icon: MessageSquare, color: 'text-accent' },
    { label: 'Views (30d)', val: '1,240', icon: Eye, color: 'text-primary' },
    { label: 'Conversion', val: '2.4%', icon: TrendingUp, color: 'text-green-500' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-32 pb-24 max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-headline font-bold text-white mb-2">Owner Dashboard</h1>
            <p className="text-muted-foreground">Welcome back, Palm Group. Here is your portfolio performance.</p>
          </div>
          <Link href="/dashboard/create">
            <Button className="rounded-full bg-primary hover:bg-primary/90 text-white h-12 px-8 font-bold gap-2">
              <Plus className="w-5 h-5" />
              New Listing
            </Button>
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, i) => (
            <div key={i} className="glass-card p-8 rounded-[24px]">
              <div className="flex justify-between items-start mb-4">
                <div className={`w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center ${stat.color}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
              </div>
              <h3 className="text-3xl font-headline font-bold text-white mb-1">{stat.val}</h3>
              <p className="text-xs text-muted-foreground uppercase tracking-widest font-medium">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Listings Table-like Grid */}
        <div className="space-y-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-headline font-semibold text-white">Your Listings</h2>
            <Button variant="ghost" className="text-muted-foreground hover:text-white">View History</Button>
          </div>
          
          <div className="grid grid-cols-1 gap-4">
            {LISTINGS.map((listing) => (
              <div key={listing.id} className="glass-card p-6 rounded-[20px] flex flex-col md:flex-row items-center gap-6 group hover:bg-white/5 transition-colors">
                <div className="relative w-full md:w-32 h-24 rounded-xl overflow-hidden shrink-0">
                  <Image
                    src={listing.images[0]}
                    alt={listing.title}
                    fill
                    className="object-cover"
                  />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1">
                    <h4 className="text-lg font-headline font-semibold text-white truncate">{listing.title}</h4>
                    <Badge className="bg-green-500/10 text-green-500 border-none text-[10px] uppercase">{listing.status}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground truncate max-w-md">
                    ${listing.price.toLocaleString()} • {listing.bedrooms} Beds • {listing.surface} m²
                  </p>
                </div>
                
                <div className="flex items-center gap-8 shrink-0 w-full md:w-auto justify-between md:justify-end border-t md:border-t-0 border-white/5 pt-4 md:pt-0">
                  <div className="text-center">
                    <p className="text-lg font-bold text-white">124</p>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-tighter">Views</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-bold text-white">8</p>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-tighter">Leads</p>
                  </div>
                  <div className="flex gap-2">
                    <Link href={`/listings/${listing.id}`}>
                      <Button variant="outline" size="sm" className="rounded-full border-white/10 hover:bg-white/5 text-white">
                        <Eye className="w-4 h-4 mr-2" />
                        Preview
                      </Button>
                    </Link>
                    <Button size="sm" className="rounded-full bg-secondary hover:bg-primary transition-colors text-white">
                      Edit
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

import Image from 'next/image';
