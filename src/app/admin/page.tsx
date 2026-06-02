
"use client";

import { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { MobileNav } from '@/components/layout/MobileNav';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { 
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { 
  ShieldCheck, 
  Home, 
  Users, 
  TrendingUp, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  ChevronRight,
  PieChart,
  Eye,
  Bed,
  Bath,
  Maximize,
  Building2,
  MapPin,
  Info
} from 'lucide-react';
import Image from 'next/image';
import { toast } from '@/hooks/use-toast';

interface PendingListing {
  id: string;
  title: string;
  price: number;
  owner: string;
  building: string;
  unit: string;
  area: number;
  bedrooms: number;
  bathrooms: number;
  floor: number;
  type: 'sale' | 'rent';
  description: string;
  amenities: string[];
}

const INITIAL_PENDING: PendingListing[] = [
  { 
    id: 'l101', 
    title: 'Luxury Family Apartment', 
    price: 8500, 
    owner: 'Sarah Connor', 
    building: 'Palm Residence', 
    unit: '1020', 
    area: 180,
    bedrooms: 3,
    bathrooms: 2,
    floor: 10,
    type: 'rent',
    description: 'Spacious three-bedroom apartment with panoramic ocean views. Includes a modern kitchen and designer finishes throughout.',
    amenities: ['24/7 Security', 'Infinity Pool', 'Private Parking']
  },
  { 
    id: 'l102', 
    title: 'Modern Studio Suite', 
    price: 2100, 
    owner: 'John Wick', 
    building: 'Azure Heights', 
    unit: '1021', 
    area: 75,
    bedrooms: 1,
    bathrooms: 1,
    floor: 21,
    type: 'rent',
    description: 'Minimalist studio perfect for urban professionals. Features high ceilings and smart home integration.',
    amenities: ['Gym Access', 'High-speed Internet', 'Concierge']
  },
  { 
    id: 'l103', 
    title: 'Skyline Penthouse', 
    price: 15000000, 
    owner: 'Tony Stark', 
    building: 'The Quartz', 
    unit: 'P-01', 
    area: 320,
    bedrooms: 4,
    bathrooms: 4.5,
    floor: 50,
    type: 'sale',
    description: 'The ultimate luxury residence. Sprawling penthouse with private terrace and floor-to-ceiling windows overlooking the entire city.',
    amenities: ['Private Elevator', 'Wine Cellar', 'Rooftop Garden', 'Spa']
  }
];

export default function AdminDashboard() {
  const [pendingListings, setPendingListings] = useState<PendingListing[]>(INITIAL_PENDING);
  const [selectedListing, setSelectedListing] = useState<PendingListing | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  const handleAction = (id: string, action: 'approve' | 'reject') => {
    setPendingListings(prev => prev.filter(item => item.id !== id));
    setIsDetailsOpen(false);
    toast({
      title: action === 'approve' ? "Listing Approved" : "Listing Rejected",
      description: action === 'approve' ? "The property is now live in the marketplace." : "The owner has been notified of the decision.",
      variant: action === 'reject' ? "destructive" : "default"
    });
  };

  const openDetails = (listing: PendingListing) => {
    setSelectedListing(listing);
    setIsDetailsOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FDFDFD] pb-32">
      <Navbar />
      
      <div className="pt-24 max-w-7xl mx-auto px-6">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12 animate-in fade-in slide-in-from-bottom-2 duration-700">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-secondary mb-2 flex items-center gap-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              Platform Governance
            </p>
            <h1 className="text-4xl font-headline font-bold text-primary tracking-tight">
              System <span className="text-secondary">Overview</span>
            </h1>
          </div>
          
          <div className="flex items-center gap-4 bg-white border border-slate-100 p-4 rounded-3xl shadow-sm">
            <div className="text-right">
              <p className="text-sm font-bold text-primary">Global Admin</p>
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Master Access</p>
            </div>
            <div className="w-10 h-10 rounded-2xl bg-primary text-white flex items-center justify-center font-bold">GA</div>
          </div>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <AdminStatCard label="Live Listings" val="142" icon={Home} color="text-blue-500" />
          <AdminStatCard label="Pending Approval" val={pendingListings.length.toString()} icon={Clock} color="text-orange-500" />
          <AdminStatCard label="Registered Users" val="840" icon={Users} color="text-purple-500" />
          <AdminStatCard label="System Health" val="99.9%" icon={TrendingUp} color="text-green-500" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-8">
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-primary">Approval Queue</h2>
                <Badge className="bg-orange-50 text-orange-600 border-none px-4 h-7 text-[10px] font-bold">{pendingListings.length} Pending</Badge>
              </div>
              
              {pendingListings.length > 0 ? (
                <div className="space-y-4">
                  {pendingListings.map((listing) => (
                    <Card key={listing.id} className="rounded-[2.5rem] border-slate-100 overflow-hidden shadow-sm flex flex-col sm:flex-row bg-white hover:border-secondary transition-all animate-in fade-in slide-in-from-right-4 duration-300">
                      <div className="w-full sm:w-48 relative shrink-0 aspect-video sm:aspect-auto">
                        <Image src={`https://picsum.photos/seed/adm${listing.id}/600/400`} alt="Pending" fill className="object-cover" />
                      </div>
                      <div className="flex-1 p-6 flex flex-col justify-between gap-4">
                        <div className="flex justify-between items-start gap-4">
                           <div>
                             <h4 className="font-bold text-primary text-md mb-1">{listing.title}</h4>
                             <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">By {listing.owner} • Unit #{listing.unit}</p>
                           </div>
                           <Badge className="bg-orange-50 text-orange-600 border-none h-6 px-3 uppercase text-[8px] font-bold tracking-widest rounded-full">Pending</Badge>
                        </div>
                        
                        <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                           <div className="flex gap-4">
                              <span className="text-xs font-bold text-primary">${listing.price.toLocaleString()}</span>
                              <span className="text-xs font-bold text-muted-foreground">{listing.area} m²</span>
                           </div>
                           <div className="flex items-center gap-2">
                             <Button 
                               variant="outline"
                               size="sm"
                               onClick={() => openDetails(listing)}
                               className="rounded-full border-slate-200 text-primary font-bold text-[10px] uppercase tracking-widest h-9 px-4 gap-2 shadow-sm"
                             >
                               <Eye className="w-3.5 h-3.5" /> Details
                             </Button>
                             <Button 
                               onClick={() => handleAction(listing.id, 'approve')}
                               className="rounded-full bg-[#10B981] hover:bg-[#059669] text-white font-bold text-[10px] uppercase tracking-widest h-9 px-4 gap-2 shadow-sm"
                             >
                               <CheckCircle2 className="w-3.5 h-3.5" /> Approve
                             </Button>
                           </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="py-20 bg-slate-50 rounded-[2.5rem] border border-dashed border-slate-200 flex flex-col items-center justify-center text-center">
                  <div className="w-16 h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center mb-4">
                    <Clock className="w-8 h-8 text-slate-200" />
                  </div>
                  <h3 className="text-lg font-bold text-primary">Queue Cleared</h3>
                  <p className="text-sm text-muted-foreground mt-1">No pending listings require attention.</p>
                </div>
              )}
            </section>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <Card className="rounded-[2.5rem] border-none bg-primary p-8 text-white relative overflow-hidden">
                <div className="relative z-10 space-y-4">
                  <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center">
                    <PieChart className="w-5 h-5 text-secondary" />
                  </div>
                  <h3 className="text-xl font-bold">Health Monitor</h3>
                  <p className="text-sm text-white/60 leading-relaxed font-medium">Platform activity is optimal. Building synchronization successful.</p>
                  <Button className="w-full rounded-2xl bg-secondary hover:bg-secondary/90 text-white font-bold h-11 text-[10px] uppercase tracking-widest">Global Report</Button>
                </div>
            </Card>

            <section>
              <h2 className="text-xl font-bold text-primary mb-6">User Activity</h2>
              <Card className="rounded-[2.5rem] border-slate-100 overflow-hidden shadow-sm bg-white divide-y divide-slate-50">
                {[
                  { name: 'Alex Rivera', role: 'Owner', status: 'Active' },
                  { name: 'Maria Garcia', role: 'Visitor', status: 'Active' },
                ].map((user, i) => (
                  <div key={i} className="p-5 flex items-center justify-between hover:bg-slate-50 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-primary border border-slate-200 text-xs">
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="font-bold text-primary text-sm">{user.name}</p>
                        <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">{user.role}</p>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-300" />
                  </div>
                ))}
              </Card>
            </section>
          </div>
        </div>
      </div>

      <Dialog open={isDetailsOpen} onOpenChange={setIsDetailsOpen}>
        <DialogContent className="max-w-[850px] w-[95vw] rounded-[4rem] p-0 border-none bg-white shadow-2xl overflow-hidden flex flex-col max-h-[95vh] outline-none">
          {selectedListing && (
            <div className="flex flex-col h-full overflow-hidden">
              <DialogHeader className="sr-only">
                <DialogTitle>{selectedListing.title}</DialogTitle>
              </DialogHeader>

              {/* Header: Title & Meta */}
              <div className="px-14 pt-14 pb-8 flex justify-between items-start bg-[#FDFDFD]">
                <div className="space-y-4 max-w-2xl">
                  <div className="flex gap-3">
                    <Badge className="bg-white border border-slate-100 text-[#0F172A] uppercase font-bold text-[10px] tracking-[0.2em] px-6 h-9 rounded-full shadow-sm">
                      {selectedListing.type}
                    </Badge>
                    <Badge className="bg-secondary text-white uppercase font-bold text-[10px] tracking-[0.2em] px-6 h-9 border-none shadow-md rounded-full">
                      Pending
                    </Badge>
                  </div>
                  <h2 className="text-5xl font-headline font-bold text-[#0F172A] tracking-tighter leading-tight">{selectedListing.title}</h2>
                  <div className="flex items-center gap-4 text-[11px] font-bold text-slate-400 uppercase tracking-[0.3em]">
                    <span className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-secondary" /> 
                      {selectedListing.building}, Unit #{selectedListing.unit}
                    </span>
                    <span className="w-2 h-2 bg-slate-100 rounded-full" />
                    <span>Submitted by <span className="text-[#0F172A] font-black">{selectedListing.owner}</span></span>
                  </div>
                </div>
                <div className="w-44 h-32 relative rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white shrink-0 -mt-2">
                  <Image src={`https://picsum.photos/seed/adm${selectedListing.id}/500/400`} alt="Preview" fill className="object-cover" />
                </div>
              </div>

              {/* Main Content: Specs & Info */}
              <div className="px-14 pb-10 space-y-10 flex-1 overflow-hidden flex flex-col">
                {/* Custom Spec Grid: Light Gray with White Icon Insets */}
                <div className="grid grid-cols-4 gap-6 p-10 bg-slate-50/80 rounded-[3rem] border border-slate-100/50">
                  <SpecItem icon={Bed} value={`${selectedListing.bedrooms} BR`} label="Bedrooms" />
                  <SpecItem icon={Bath} value={`${selectedListing.bathrooms} BA`} label="Bathrooms" />
                  <SpecItem icon={Maximize} value={`${selectedListing.area} m²`} label="Surface" />
                  <SpecItem icon={Building2} value={`Floor ${selectedListing.floor}`} label="Level" />
                </div>

                <div className="grid grid-cols-2 gap-12 flex-1">
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-2xl bg-slate-50 flex items-center justify-center">
                        <Info className="w-5 h-5 text-[#0F172A]" />
                      </div>
                      <h4 className="text-xl font-bold text-[#0F172A] tracking-tight">Property Summary</h4>
                    </div>
                    <p className="text-lg text-slate-500 leading-relaxed font-medium line-clamp-4">
                      {selectedListing.description}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-2xl bg-slate-50 flex items-center justify-center">
                        <CheckCircle2 className="w-5 h-5 text-[#0F172A]" />
                      </div>
                      <h4 className="text-xl font-bold text-[#0F172A] tracking-tight">Verified Amenities</h4>
                    </div>
                    <div className="flex flex-wrap gap-2.5">
                      {selectedListing.amenities.map((item, i) => (
                        <Badge key={i} variant="outline" className="border-slate-100 text-[#0F172A] font-bold text-[9px] uppercase tracking-[0.2em] px-5 h-10 rounded-2xl bg-white shadow-sm">
                          {item}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer: Price & Pill Buttons */}
              <div className="px-14 py-10 bg-white border-t border-slate-50 flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.4em] mb-1">Valuation Breakdown</span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-6xl font-headline font-bold text-[#0F172A] tracking-tighter">
                      ${selectedListing.price.toLocaleString()}
                    </span>
                    <span className="text-lg text-slate-400 font-bold uppercase tracking-widest">
                      {selectedListing.type === 'rent' ? '/mo' : 'total'}
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center gap-5">
                  <Button 
                    variant="outline"
                    onClick={() => handleAction(selectedListing.id, 'reject')}
                    className="rounded-full border-2 border-slate-100 text-[#EF4444] hover:bg-red-50 hover:border-red-200 h-20 px-10 font-bold text-xs uppercase tracking-[0.3em] gap-3 shadow-sm transition-all"
                  >
                    <XCircle className="w-5 h-5" /> Reject
                  </Button>
                  <Button 
                    onClick={() => handleAction(selectedListing.id, 'approve')}
                    className="rounded-full bg-[#10B981] hover:bg-[#059669] text-white font-bold h-20 px-14 text-xs uppercase tracking-[0.3em] gap-3 shadow-[0_20px_40px_rgba(16,185,129,0.2)] hover:-translate-y-1 transition-all"
                  >
                    <CheckCircle2 className="w-5 h-5" /> Approve Listing
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
      
      <MobileNav />
    </div>
  );
}

function SpecItem({ icon: Icon, value, label }: { icon: any, value: string, label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="w-16 h-16 rounded-[1.25rem] bg-white flex items-center justify-center mb-4 text-[#0F172A] shadow-sm border border-slate-50">
        <Icon className="w-7 h-7 stroke-[1.5]" />
      </div>
      <p className="text-2xl font-black text-[#0F172A] tracking-tighter">{value}</p>
      <p className="text-[10px] text-slate-400 uppercase font-black tracking-[0.3em] mt-2">{label}</p>
    </div>
  );
}

function AdminStatCard({ label, val, icon: Icon, color }: any) {
  return (
    <div className="bg-white rounded-[2.5rem] border border-slate-50 p-8 shadow-sm group hover:border-secondary transition-all">
      <div className={`w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center mb-6 border border-slate-50 group-hover:bg-primary group-hover:text-white transition-colors ${color}`}>
        <Icon className="w-7 h-7" />
      </div>
      <h3 className="text-4xl font-bold text-primary tracking-tighter mb-1">{val}</h3>
      <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-[0.3em]">{label}</p>
    </div>
  );
}
