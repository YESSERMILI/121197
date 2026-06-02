"use client";

import { Navbar } from '@/components/layout/Navbar';
import { MobileNav } from '@/components/layout/MobileNav';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { 
  ShieldCheck, 
  Home, 
  Users, 
  TrendingUp, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  ChevronRight,
  PieChart
} from 'lucide-react';
import Image from 'next/image';
import { toast } from '@/hooks/use-toast';

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-[#FDFDFD] pb-32">
      <Navbar />
      
      <div className="pt-24 max-w-7xl mx-auto px-6">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12 animate-in fade-in slide-in-from-bottom-2 duration-700">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-secondary mb-2 flex items-center gap-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              System Administration
            </p>
            <h1 className="text-4xl font-headline font-bold text-primary tracking-tight">
              Platform <span className="text-secondary">Governance</span>
            </h1>
          </div>
          
          <div className="flex items-center gap-4 bg-white border border-slate-100 p-4 rounded-xl shadow-sm">
            <div className="text-right">
              <p className="text-sm font-bold text-primary">Global Admin</p>
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Master Access</p>
            </div>
            <div className="w-10 h-10 rounded-lg bg-primary text-white flex items-center justify-center font-bold">GA</div>
          </div>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <AdminStatCard label="Live Listings" val="142" icon={Home} color="text-blue-500" />
          <AdminStatCard label="Pending Approval" val="8" icon={Clock} color="text-orange-500" />
          <AdminStatCard label="Registered Users" val="840" icon={Users} color="text-purple-500" />
          <AdminStatCard label="System Health" val="99.9%" icon={TrendingUp} color="text-green-500" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-8">
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-primary">Approval Queue</h2>
                <Badge className="bg-orange-50 text-orange-600 border-none px-4 h-7 text-[10px] font-bold">8 Pending</Badge>
              </div>
              <div className="space-y-4">
                {[
                  { id: 'l4', title: 'Luxury Family Apartment', price: 8500, owner: 'Sarah Connor', building: 'Palm Residence', unit: '1020' },
                  { id: 'l5', title: 'Modern Studio Suite', price: 2100, owner: 'John Wick', building: 'Azure Heights', unit: '1021' }
                ].map((listing, i) => (
                  <Card key={i} className="rounded-2xl border-slate-100 overflow-hidden shadow-sm flex flex-col sm:flex-row bg-white hover:border-secondary transition-all">
                    <div className="w-full sm:w-48 relative shrink-0 aspect-video sm:aspect-auto">
                      <Image src={`https://picsum.photos/seed/adm${i}/600/400`} alt="Pending" fill className="object-cover" />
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
                            <span className="text-xs font-bold text-muted-foreground">180 m²</span>
                         </div>
                         <div className="flex items-center gap-2">
                           <Button 
                             onClick={() => toast({ title: "Approved", description: "Listing is now live." })}
                             size="sm"
                             className="rounded-lg bg-green-500 hover:bg-green-600 text-white font-bold text-[10px] uppercase tracking-widest h-9 px-4 gap-2"
                           >
                             <CheckCircle2 className="w-3.5 h-3.5" /> Approve
                           </Button>
                           <Button variant="outline" size="sm" className="rounded-lg border-slate-200 text-destructive h-9 px-4 font-bold text-[10px] uppercase tracking-widest gap-2">
                             <XCircle className="w-3.5 h-3.5" /> Reject
                           </Button>
                         </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </section>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <Card className="rounded-2xl border-none bg-primary p-8 text-white relative overflow-hidden">
                <div className="relative z-10 space-y-4">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                    <PieChart className="w-5 h-5 text-secondary" />
                  </div>
                  <h3 className="text-xl font-bold">System Status</h3>
                  <p className="text-sm text-white/60 leading-relaxed font-medium">Marketplace activity is up 12% following the latest building sync. No anomalies detected.</p>
                  <Button className="w-full rounded-xl bg-secondary hover:bg-secondary/90 text-white font-bold h-11 text-[10px] uppercase tracking-widest">Global Report</Button>
                </div>
            </Card>

            <section>
              <h2 className="text-xl font-bold text-primary mb-6">User Activity</h2>
              <Card className="rounded-2xl border-slate-100 overflow-hidden shadow-sm bg-white divide-y divide-slate-50">
                {[
                  { name: 'Alex Rivera', role: 'Owner', status: 'Active' },
                  { name: 'Maria Garcia', role: 'Visitor', status: 'Active' },
                  { name: 'David Smith', role: 'Owner', status: 'Suspended' },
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
      <MobileNav />
    </div>
  );
}

function AdminStatCard({ label, val, icon: Icon, color }: any) {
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
