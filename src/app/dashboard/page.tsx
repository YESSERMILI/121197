"use client";

import { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { MobileNav } from '@/components/layout/MobileNav';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  MessageSquare, 
  Home, 
  Plus, 
  TrendingUp, 
  Eye, 
  Sparkles,
  ChevronRight,
  MoreVertical,
  Activity,
  Layers,
  Clock
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { LISTINGS } from '@/app/lib/mock-data';
import { toast } from '@/hooks/use-toast';
import { inquirySummaryForOwner } from '@/ai/flows/inquiry-summary-for-owner';

export default function OwnerDashboard() {
  const [isSummarizing, setIsSummarizing] = useState<string | null>(null);

  const handleSummarizeLead = async (leadId: string, message: string) => {
    setIsSummarizing(leadId);
    try {
      const result = await inquirySummaryForOwner({ message });
      toast({
        title: "AI Inquiry Summary",
        description: result.summary,
      });
    } catch (error) {
      toast({ variant: "destructive", title: "AI Analysis Failed" });
    } finally {
      setIsSummarizing(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFDFD] pb-32">
      <Navbar />
      
      <div className="pt-24 max-w-7xl mx-auto px-6">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12 animate-in fade-in slide-in-from-bottom-2 duration-700">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-secondary mb-2">Owner Portal</p>
            <h1 className="text-4xl font-headline font-bold text-primary tracking-tight">
              My <span className="text-secondary">Properties</span>
            </h1>
          </div>
          
          <Link href="/dashboard/create">
            <Button className="rounded-xl bg-primary hover:bg-primary/90 text-white font-bold h-12 px-8 shadow-sm gap-2">
              <Plus className="w-4 h-4" />
              Add Listing
            </Button>
          </Link>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <StatCard label="Live Listings" val="8" icon={Home} color="text-blue-500" />
          <StatCard label="New Inquiries" val="42" icon={MessageSquare} color="text-purple-500" />
          <StatCard label="Property Views" val="18.9K" icon={Eye} color="text-green-500" />
          <StatCard label="Monthly Growth" val="+12%" icon={TrendingUp} color="text-orange-500" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-8">
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-primary">Managed Listings</h2>
                <Button variant="ghost" className="text-[10px] font-bold uppercase tracking-widest">View All</Button>
              </div>
              <div className="space-y-4">
                {LISTINGS.slice(0, 3).map((listing) => (
                  <ListingManagerCard key={listing.id} listing={listing} />
                ))}
              </div>
            </section>

            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-primary">Recent Inquiries</h2>
                <Badge className="bg-slate-100 text-primary border-none text-[10px] font-bold px-4 h-7">12 New</Badge>
              </div>
              <Card className="rounded-2xl border-slate-100 overflow-hidden shadow-sm bg-white divide-y divide-slate-50">
                {[
                  { id: 'lead1', name: 'James Wilson', property: 'Azure Penthouse', status: 'new', msg: "I'm interested in the lease flexibility for this unit." },
                  { id: 'lead2', name: 'Sarah Miller', property: 'Oceanfront Villa', status: 'contacted', msg: "I'd like to schedule a visit this Friday." },
                ].map((lead, i) => (
                  <div key={i} className="p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:bg-slate-50 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm">
                        {lead.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <h4 className="font-bold text-primary text-sm">{lead.name}</h4>
                        <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider">{lead.property}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 w-full sm:w-auto">
                       <Button 
                         variant="outline" 
                         size="sm"
                         onClick={() => handleSummarizeLead(lead.id, lead.msg)}
                         disabled={isSummarizing === lead.id}
                         className="rounded-lg h-9 px-4 text-[10px] font-bold uppercase tracking-widest border-slate-200"
                       >
                         {isSummarizing === lead.id ? <Clock className="w-3 h-3 animate-spin" /> : "AI Summary"}
                       </Button>
                       <Button size="sm" className="rounded-lg h-9 px-6 text-[10px] font-bold uppercase tracking-widest bg-primary text-white ml-auto sm:ml-0">Contact</Button>
                    </div>
                  </div>
                ))}
              </Card>
            </section>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <Card className="rounded-2xl border-none p-8 bg-primary text-white relative overflow-hidden">
               <div className="relative z-10 space-y-4">
                 <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-secondary" />
                 </div>
                 <h3 className="text-xl font-bold tracking-tight">AI Insights</h3>
                 <p className="text-sm text-white/60 leading-relaxed font-medium">Interest in Downtown studios has surged by 24% this week. Consider adjusting your feature tags.</p>
                 <Button className="w-full rounded-xl bg-secondary hover:bg-secondary/90 text-white font-bold h-11 text-[10px] uppercase tracking-widest">Analyze Market</Button>
               </div>
            </Card>

            <Card className="rounded-2xl border-slate-100 p-8 flex flex-col items-center text-center bg-white shadow-sm">
              <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center mb-4 border border-slate-100">
                <Home className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-primary">Palm Group Realty</h3>
              <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest mb-6">Verified Property Owner</p>
              <div className="grid grid-cols-2 gap-3 w-full">
                 <Button variant="outline" className="rounded-lg h-10 border-slate-200 font-bold text-[10px] uppercase tracking-widest">Profile</Button>
                 <Button variant="outline" className="rounded-lg h-10 border-slate-200 font-bold text-[10px] uppercase tracking-widest">Billing</Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
      <MobileNav />
    </div>
  );
}

function StatCard({ label, val, icon: Icon, color }: any) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm group hover:border-secondary transition-all">
      <div className={`w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center mb-4 border border-slate-100 group-hover:bg-primary group-hover:text-white transition-colors ${color}`}>
        <Icon className="w-5 h-5" />
      </div>
      <h3 className="text-2xl font-bold text-primary tracking-tight mb-1">{val}</h3>
      <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">{label}</p>
    </div>
  );
}

function ListingManagerCard({ listing }: { listing: any }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm flex flex-col sm:flex-row group hover:border-secondary transition-all">
      <div className="w-full sm:w-48 relative shrink-0 aspect-video sm:aspect-auto">
        <Image src={listing.images[0]} alt={listing.title} fill className="object-cover" />
      </div>
      <div className="flex-1 p-6 flex flex-col justify-between gap-4">
        <div className="flex justify-between items-start gap-4">
          <div>
            <h4 className="font-bold text-primary truncate text-md mb-1">{listing.title}</h4>
            <div className="flex items-center gap-3 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
               <span>${listing.price.toLocaleString()}</span>
               <span className="w-1 h-1 rounded-full bg-slate-200" />
               <span>{listing.bedrooms} BR</span>
            </div>
          </div>
          <Badge className={`uppercase text-[9px] font-bold h-6 px-3 rounded-full border-none ${
            listing.status === 'published' ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'
          }`}>
            {listing.status}
          </Badge>
        </div>
        
        <div className="flex items-center justify-between pt-4 border-t border-slate-50">
           <div className="flex gap-4">
              <div className="text-center">
                 <p className="text-md font-bold text-primary leading-none">{listing.views || 0}</p>
                 <p className="text-[8px] text-muted-foreground uppercase font-bold tracking-widest mt-1">Views</p>
              </div>
              <div className="text-center">
                 <p className="text-md font-bold text-primary leading-none">14</p>
                 <p className="text-[8px] text-muted-foreground uppercase font-bold tracking-widest mt-1">Leads</p>
              </div>
           </div>
           <div className="flex items-center gap-2">
              <Link href={`/listings/${listing.id}`}>
                <Button variant="outline" size="sm" className="rounded-lg h-9 px-4 font-bold text-[10px] uppercase tracking-widest border-slate-200">View</Button>
              </Link>
              <Button size="sm" className="rounded-lg h-9 px-4 font-bold text-[10px] uppercase tracking-widest bg-primary text-white">Edit</Button>
           </div>
        </div>
      </div>
    </div>
  );
}
