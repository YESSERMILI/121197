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
    <div className="min-h-screen bg-[#FDFDFD] pb-32">
      <Navbar />
      
      <div className="pt-24 max-w-7xl mx-auto px-6">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-secondary mb-2 flex items-center gap-2">
              <ShieldCheck className="w-3 h-3" />
              Admin Control Panel
            </p>
            <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary tracking-tight">
              Platform <span className="text-secondary">Management</span>
            </h1>
          </div>
          
          <div className="flex items-center gap-4 bg-white border border-slate-100 p-4 rounded-xl shadow-sm">
            <div className="text-right">
              <p className="text-sm font-bold text-primary">System Admin</p>
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Global Access</p>
            </div>
            <div className="w-10 h-10 rounded-lg bg-primary text-white flex items-center justify-center font-bold">SA</div>
          </div>
        </header>

        <Tabs defaultValue="approvals" className="space-y-10">
          <TabsList className="bg-slate-100 p-1 h-14 rounded-xl w-full md:w-auto shadow-sm">
            <TabsTrigger value="overview" className="rounded-lg h-full px-8 font-bold text-[11px] uppercase tracking-widest data-[state=active]:bg-white data-[state=active]:text-primary">Analytics</TabsTrigger>
            <TabsTrigger value="approvals" className="rounded-lg h-full px-8 font-bold text-[11px] uppercase tracking-widest data-[state=active]:bg-white data-[state=active]:text-primary">Approval Queue</TabsTrigger>
            <TabsTrigger value="users" className="rounded-lg h-full px-8 font-bold text-[11px] uppercase tracking-widest data-[state=active]:bg-white data-[state=active]:text-primary">Users</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-10 animate-in fade-in duration-700">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <AdminStatCard label="Live Listings" val="142" icon={Home} color="text-blue-500" />
              <AdminStatCard label="Pending Approval" val="8" icon={Clock} color="text-orange-500" />
              <AdminStatCard label="Total Owners" val="32" icon={Users} color="text-purple-500" />
              <AdminStatCard label="Monthly Growth" val="+24%" icon={TrendingUp} color="text-green-500" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <Card className="lg:col-span-2 rounded-2xl border-slate-100 shadow-sm p-8 bg-white">
                <CardHeader className="p-0 mb-8 flex flex-row items-center justify-between">
                  <div>
                    <CardTitle className="text-xl font-headline font-bold text-primary">System Activity</CardTitle>
                    <p className="text-xs text-muted-foreground font-medium mt-1">Real-time platform logs</p>
                  </div>
                  <Badge className="bg-slate-100 text-primary h-8 px-4 font-bold text-[10px] uppercase">Last 24h</Badge>
                </CardHeader>
                <div className="space-y-6">
                  {[1, 2, 3].map((_, i) => (
                    <div key={i} className="flex items-center justify-between group cursor-pointer hover:bg-slate-50 p-2 rounded-lg transition-all">
                      <div className="flex items-center gap-6">
                        <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center border border-slate-100">
                          <Eye className="w-5 h-5 text-secondary" />
                        </div>
                        <div>
                          <p className="font-bold text-primary">High traffic detected in Downtown sector</p>
                          <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest mt-1">Property Insight • 2h ago</p>
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-slate-200" />
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="rounded-2xl border-none bg-primary p-8 text-white relative overflow-hidden group">
                <div className="relative z-10 h-full flex flex-col">
                  <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-6">
                    <PieChart className="w-6 h-6 text-secondary" />
                  </div>
                  <h3 className="text-2xl font-headline font-bold mb-3 tracking-tight">Market Report</h3>
                  <p className="text-sm font-medium text-white/60 mb-8 leading-relaxed">Platform activity has increased by 12% following the latest ERP unit synchronization.</p>
                  <Button className="w-full h-12 rounded-xl bg-secondary hover:bg-secondary/90 text-white font-bold text-[10px] uppercase tracking-widest mt-auto">Download Data</Button>
                </div>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="approvals" className="space-y-6 animate-in fade-in duration-700">
             <div className="grid grid-cols-1 gap-6">
                {[
                  { id: 'l4', title: 'Luxury Family Apartment', price: 8500, owner: 'Sarah Connor', building: 'Palm Residence', unit: '1020' },
                  { id: 'l5', title: 'Modern Studio Suite', price: 2100, owner: 'John Wick', building: 'Azure Heights', unit: '1021' }
                ].map((listing, i) => (
                  <Card key={i} className="rounded-2xl border-slate-100 overflow-hidden shadow-sm flex flex-col md:flex-row bg-white hover:border-secondary transition-all min-h-[180px]">
                    <div className="w-full md:w-64 relative overflow-hidden shrink-0 aspect-video md:aspect-auto">
                      <Image 
                        src={`https://picsum.photos/seed/adm${i}/600/400`} 
                        alt="Pending" 
                        fill 
                        className="object-cover" 
                      />
                      <Badge className="absolute top-4 left-4 bg-white/95 text-primary font-bold uppercase tracking-widest text-[8px] h-7 px-3 rounded-lg shadow-sm border-none">UNIT #{listing.unit}</Badge>
                    </div>
                    <div className="flex-1 p-8 flex flex-col justify-between">
                      <div className="flex justify-between items-start gap-4">
                         <div>
                           <h4 className="text-xl font-headline font-bold text-primary mb-1">{listing.title}</h4>
                           <div className="flex items-center gap-2 text-muted-foreground">
                             <span className="text-[10px] font-bold uppercase tracking-widest">Submitted by {listing.owner} • {listing.building}</span>
                           </div>
                         </div>
                         <Badge className="bg-orange-50 text-orange-600 border-none h-7 px-4 uppercase text-[9px] font-bold tracking-widest rounded-full">Pending</Badge>
                      </div>
                      
                      <div className="flex gap-4 mt-4 mb-6">
                         <div className="px-4 py-2 bg-slate-50 rounded-lg text-[10px] font-bold text-primary border border-slate-100">${listing.price.toLocaleString()}</div>
                         <div className="px-4 py-2 bg-slate-50 rounded-lg text-[10px] font-bold text-primary border border-slate-100">3 BR • 180 m²</div>
                      </div>

                      <div className="flex items-center gap-3 pt-6 border-t border-slate-50 mt-auto">
                         <Button 
                           onClick={() => toast({ title: "Approved", description: "Listing is now live on the marketplace." })}
                           className="rounded-lg bg-green-500 hover:bg-green-600 text-white font-bold text-[10px] uppercase tracking-widest h-11 gap-2 shadow-sm"
                         >
                           <CheckCircle2 className="w-4 h-4" /> Approve
                         </Button>
                         <Button variant="outline" className="rounded-lg border-slate-200 text-destructive hover:bg-destructive/5 font-bold text-[10px] uppercase tracking-widest h-11 gap-2">
                           <XCircle className="w-4 h-4" /> Reject
                         </Button>
                         <Button variant="ghost" className="rounded-lg font-bold text-[10px] uppercase tracking-widest h-11 ml-auto">Preview</Button>
                      </div>
                    </div>
                  </Card>
                ))}
             </div>
          </TabsContent>

          <TabsContent value="users" className="animate-in fade-in duration-700">
            <Card className="rounded-2xl border-slate-100 overflow-hidden shadow-sm bg-white">
              <div className="p-8 border-b border-slate-50 bg-slate-50/50 flex justify-between items-center">
                <h3 className="text-xl font-headline font-bold text-primary">User Directory</h3>
                <Button className="rounded-lg bg-primary text-white font-bold text-[10px] uppercase tracking-widest h-10 px-6">Manage Access</Button>
              </div>
              <div className="divide-y divide-slate-50">
                {[
                  { name: 'Alex Rivera', role: 'Owner', status: 'Active', listings: 12 },
                  { name: 'Maria Garcia', role: 'Visitor', status: 'Active', listings: 0 },
                  { name: 'David Smith', role: 'Owner', status: 'Suspended', listings: 4 },
                ].map((user, i) => (
                  <div key={i} className="p-8 flex items-center justify-between hover:bg-slate-50 transition-colors">
                    <div className="flex items-center gap-6">
                      <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center font-bold text-primary border border-slate-200">
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="font-bold text-primary">{user.name}</p>
                        <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">{user.role} • {user.listings} Properties</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                       <Badge className={`h-7 px-3 text-[9px] font-bold uppercase tracking-widest border-none ${user.status === 'Active' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                         {user.status}
                       </Badge>
                       <Button variant="outline" size="icon" className="h-9 w-9 rounded-lg border-slate-200">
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
    <Card className="rounded-2xl border-slate-100 shadow-sm p-8 bg-white group hover:border-secondary transition-all">
      <div className={`w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center mb-6 border border-slate-100 transition-colors group-hover:bg-primary group-hover:text-white ${color}`}>
        <Icon className="w-6 h-6" />
      </div>
      <h3 className="text-3xl font-headline font-bold text-primary mb-1 tracking-tight">{val}</h3>
      <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">{label}</p>
    </Card>
  );
}
