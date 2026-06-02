"use client";

import { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { MobileNav } from '@/components/layout/MobileNav';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  ShieldCheck, 
  Home, 
  Users, 
  TrendingUp, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  Eye, 
  ChevronRight,
  PieChart
} from 'lucide-react';
import Image from 'next/image';
import { toast } from '@/hooks/use-toast';

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-[#FDFDFD] pb-24 lg:pb-12">
      <Navbar />
      
      <div className="pt-24 max-w-7xl mx-auto px-4 md:px-6">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-secondary mb-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              Administrator Control Panel
            </div>
            <h1 className="text-4xl md:text-5xl font-headline font-black text-primary tracking-tighter">
              Platform <span className="text-secondary">Governance</span>
            </h1>
          </div>
          
          <div className="flex items-center gap-4 bg-accent/30 p-4 rounded-3xl border border-accent">
            <div className="text-right">
              <p className="text-sm font-black text-primary">System Admin</p>
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Global Access</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-primary text-white flex items-center justify-center font-black">SA</div>
          </div>
        </header>

        <Tabs defaultValue="approvals" className="space-y-10">
          <TabsList className="bg-white border border-accent p-1 h-14 rounded-2xl w-full md:w-auto overflow-x-auto overflow-y-hidden shadow-sm">
            <TabsTrigger value="overview" className="rounded-xl h-full px-8 font-bold data-[state=active]:bg-primary data-[state=active]:text-white">Analytics</TabsTrigger>
            <TabsTrigger value="approvals" className="rounded-xl h-full px-8 font-bold data-[state=active]:bg-primary data-[state=active]:text-white">Queue</TabsTrigger>
            <TabsTrigger value="users" className="rounded-xl h-full px-8 font-bold data-[state=active]:bg-primary data-[state=active]:text-white">Users</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <AdminStatCard label="Live Units" val="142" icon={Home} color="text-blue-500" />
              <AdminStatCard label="Pending Approval" val="8" icon={Clock} color="text-orange-500" />
              <AdminStatCard label="Active Owners" val="32" icon={Users} color="text-purple-500" />
              <AdminStatCard label="Platform Reach" val="24.8K" icon={TrendingUp} color="text-green-500" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <Card className="lg:col-span-2 rounded-[40px] border-accent shadow-xl shadow-primary/5 p-10 bg-white">
                <div className="flex justify-between items-center mb-10">
                  <CardTitle className="text-2xl font-headline font-black text-primary">System Activity</CardTitle>
                  <Badge className="bg-accent text-primary h-8 px-4 font-black">LAST 24 HOURS</Badge>
                </div>
                <div className="space-y-8">
                  {[1, 2, 3].map((_, i) => (
                    <div key={i} className="flex items-center justify-between group cursor-pointer hover:translate-x-1 transition-all">
                      <div className="flex items-center gap-6">
                        <div className="w-14 h-14 rounded-2xl bg-accent flex items-center justify-center group-hover:bg-secondary/10 group-hover:text-secondary transition-colors">
                          <Eye className="w-6 h-6" />
                        </div>
                        <div>
                          <p className="text-lg font-black text-primary">Search surge in 'Downtown' area</p>
                          <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest mt-0.5">Demand up by 15% • 2h ago</p>
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-accent-foreground/30" />
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="rounded-[40px] border-none bg-primary p-10 text-white relative overflow-hidden">
                <div className="relative z-10 h-full flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mb-8">
                      <PieChart className="w-6 h-6 text-secondary" />
                    </div>
                    <h3 className="text-3xl font-headline font-black tracking-tighter leading-tight mb-4">Platform Growth</h3>
                    <p className="text-sm font-medium text-white/60 leading-relaxed mb-10">Listing volume has increased by 12% since ERP synchronization was enabled.</p>
                  </div>
                  <Button className="w-full h-14 rounded-2xl bg-secondary hover:opacity-90 font-black text-xs uppercase tracking-widest">Generate Report</Button>
                </div>
                <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-secondary/20 rounded-full blur-3xl" />
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="approvals" className="space-y-8 animate-in fade-in duration-500">
             <div className="grid grid-cols-1 gap-6">
                {[
                  { id: 'l4', title: 'Spacious Family Apartment', price: 8500, owner: 'Sarah Connor', building: 'Palm Residence', unit: '1020' },
                  { id: 'l5', title: 'Minimalist Studio in Heights', price: 2100, owner: 'John Wick', building: 'Azure Heights', unit: '1021' }
                ].map((listing, i) => (
                  <Card key={i} className="rounded-[32px] border-accent overflow-hidden shadow-xl shadow-primary/5 flex flex-col md:flex-row bg-white hover:border-secondary/20 transition-all group min-h-[220px]">
                    <div className="w-full md:w-72 relative overflow-hidden shrink-0 aspect-[4/3] md:aspect-auto">
                      <Image 
                        src={`https://picsum.photos/seed/adm${i}/600/400`} 
                        alt="Pending" 
                        fill 
                        className="object-cover group-hover:scale-110 transition-transform duration-700" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                      <Badge className="absolute top-4 left-4 bg-white/95 backdrop-blur-md text-primary font-black uppercase tracking-widest text-[8px] border-none h-7 px-3 rounded-lg shadow-sm">UNIT #{listing.unit}</Badge>
                    </div>
                    <div className="flex-1 p-8 flex flex-col justify-between">
                      <div className="flex justify-between items-start gap-4">
                         <div>
                           <h4 className="text-2xl font-headline font-black text-secondary mb-1 group-hover:text-primary transition-colors tracking-tight">{listing.title}</h4>
                           <div className="flex items-center gap-2 text-muted-foreground">
                             <Users className="w-3.5 h-3.5" />
                             <span className="text-xs font-bold">Submitted by {listing.owner} • {listing.building}</span>
                           </div>
                         </div>
                         <Badge className="bg-orange-50 text-orange-600 border-none h-7 px-4 uppercase text-[9px] font-black tracking-widest rounded-full">PENDING REVIEW</Badge>
                      </div>
                      
                      <div className="flex gap-3 my-6">
                         <div className="px-5 py-2.5 bg-accent/50 rounded-xl text-[11px] font-black text-primary">${listing.price.toLocaleString()}</div>
                         <div className="px-5 py-2.5 bg-accent/50 rounded-xl text-[11px] font-black text-primary">3 BR • 180 m²</div>
                      </div>

                      <div className="flex items-center gap-3 pt-6 border-t border-accent/30">
                         <Button 
                           onClick={() => toast({ title: "Listing Approved", description: "Successfully published to marketplace." })}
                           className="rounded-xl bg-green-500 hover:bg-green-600 text-white font-black text-[10px] uppercase tracking-widest px-6 h-11 gap-2 shadow-lg shadow-green-500/10"
                         >
                           <CheckCircle2 className="w-4 h-4" /> Approve
                         </Button>
                         <Button variant="outline" className="rounded-xl border-accent text-destructive hover:bg-destructive/5 font-black text-[10px] uppercase tracking-widest px-5 h-11 gap-2">
                           <XCircle className="w-4 h-4" /> Reject
                         </Button>
                         <Button variant="ghost" className="rounded-xl font-black text-[10px] uppercase tracking-widest px-5 h-11 hover:bg-accent ml-auto">Preview</Button>
                      </div>
                    </div>
                  </Card>
                ))}
             </div>
          </TabsContent>

          <TabsContent value="users" className="space-y-8">
            <Card className="rounded-[40px] border-accent overflow-hidden shadow-sm bg-white">
              <div className="p-10 border-b border-accent bg-accent/10 flex justify-between items-center">
                <h3 className="text-2xl font-headline font-black text-primary">User Directory</h3>
                <Button className="rounded-xl bg-primary text-white font-black text-xs uppercase tracking-widest px-6 h-10">Sync ERP</Button>
              </div>
              <div className="divide-y divide-accent/50">
                {[
                  { name: 'Alex Rivera', role: 'Owner', status: 'Active', listings: 12 },
                  { name: 'Maria Garcia', role: 'Visitor', status: 'Active', listings: 0 },
                  { name: 'David Smith', role: 'Owner', status: 'Suspended', listings: 4 },
                ].map((user, i) => (
                  <div key={i} className="p-10 flex items-center justify-between hover:bg-accent/10 transition-colors">
                    <div className="flex items-center gap-6">
                      <div className="w-14 h-14 rounded-2xl bg-accent flex items-center justify-center font-black text-primary">
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="text-lg font-black text-primary">{user.name}</p>
                        <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest">{user.role} • {user.listings} Listings</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                       <Badge className={`h-7 px-3 text-[9px] font-black uppercase tracking-widest border-none ${user.status === 'Active' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                         {user.status}
                       </Badge>
                       <Button variant="outline" size="icon" className="h-10 w-10 rounded-xl border-accent">
                         <ChevronRight className="w-4 h-4" />
                       </Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
      <MobileNav />
    </div>
  );
}

function AdminStatCard({ label, val, icon: Icon, color }: any) {
  return (
    <Card className="rounded-[32px] border-accent shadow-xl shadow-primary/5 p-8 bg-white group hover:border-secondary/20 transition-all hover:-translate-y-1">
      <div className={`w-12 h-12 rounded-2xl bg-accent flex items-center justify-center mb-6 transition-transform group-hover:scale-110 shadow-sm ${color}`}>
        <Icon className="w-6 h-6" />
      </div>
      <h3 className="text-3xl font-headline font-black text-primary mb-1 tracking-tighter">{val}</h3>
      <p className="text-[10px] text-muted-foreground uppercase font-black tracking-[0.2em]">{label}</p>
    </Card>
  );
}
