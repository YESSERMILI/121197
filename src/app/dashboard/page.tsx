
"use client";

import { useState, useEffect } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { MobileNav } from '@/components/layout/MobileNav';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  LayoutDashboard, 
  MessageSquare, 
  Home, 
  User, 
  ShieldCheck, 
  Plus, 
  TrendingUp, 
  Eye, 
  CheckCircle2, 
  Clock, 
  XCircle,
  Calendar,
  Settings,
  Heart,
  FileText
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { LISTINGS } from '@/app/lib/mock-data';

// Role type definition
type UserRole = 'registered_user' | 'owner' | 'admin';

export default function UnifiedDashboard() {
  const [role, setRole] = useState<UserRole>('owner'); // Mocked role for demo

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-24 lg:pb-0">
      <Navbar />
      
      <div className="pt-24 max-w-7xl mx-auto px-4 md:px-6">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-10">
          <div>
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-secondary mb-1">
              <ShieldCheck className="w-3 h-3" />
              Verified {role.replace('_', ' ')}
            </div>
            <h1 className="text-4xl font-headline font-black text-primary tracking-tighter">
              Welcome back, <span className="text-secondary">Palm Group</span>
            </h1>
          </div>
          <div className="flex items-center gap-3">
            {role === 'owner' && (
              <Link href="/dashboard/create">
                <Button className="rounded-2xl bg-primary text-white font-bold h-12 px-6 shadow-xl shadow-primary/10 gap-2">
                  <Plus className="w-5 h-5" />
                  New Listing
                </Button>
              </Link>
            )}
            <div className="flex -space-x-2">
              <button 
                onClick={() => setRole('registered_user')}
                className={`w-10 h-10 rounded-full border-2 border-white flex items-center justify-center text-xs font-bold transition-all ${role === 'registered_user' ? 'bg-secondary text-white scale-110' : 'bg-white text-muted-foreground'}`}
              >U</button>
              <button 
                onClick={() => setRole('owner')}
                className={`w-10 h-10 rounded-full border-2 border-white flex items-center justify-center text-xs font-bold transition-all ${role === 'owner' ? 'bg-secondary text-white scale-110' : 'bg-white text-muted-foreground'}`}
              >O</button>
              <button 
                onClick={() => setRole('admin')}
                className={`w-10 h-10 rounded-full border-2 border-white flex items-center justify-center text-xs font-bold transition-all ${role === 'admin' ? 'bg-secondary text-white scale-110' : 'bg-white text-muted-foreground'}`}
              >A</button>
            </div>
          </div>
        </header>

        <Tabs defaultValue="overview" className="space-y-8">
          <TabsList className="bg-white border border-accent p-1 h-14 rounded-2xl w-full md:w-auto overflow-x-auto overflow-y-hidden">
            <TabsTrigger value="overview" className="rounded-xl h-full px-6 font-bold data-[state=active]:bg-primary data-[state=active]:text-white">Overview</TabsTrigger>
            {role === 'owner' && <TabsTrigger value="listings" className="rounded-xl h-full px-6 font-bold data-[state=active]:bg-primary data-[state=active]:text-white">My Listings</TabsTrigger>}
            {role === 'owner' && <TabsTrigger value="leads" className="rounded-xl h-full px-6 font-bold data-[state=active]:bg-primary data-[state=active]:text-white">Leads</TabsTrigger>}
            {role === 'registered_user' && <TabsTrigger value="favorites" className="rounded-xl h-full px-6 font-bold data-[state=active]:bg-primary data-[state=active]:text-white">Favorites</TabsTrigger>}
            {role === 'registered_user' && <TabsTrigger value="visits" className="rounded-xl h-full px-6 font-bold data-[state=active]:bg-primary data-[state=active]:text-white">Visit Requests</TabsTrigger>}
            {role === 'admin' && <TabsTrigger value="approvals" className="rounded-xl h-full px-6 font-bold data-[state=active]:bg-primary data-[state=active]:text-white">Approvals</TabsTrigger>}
            <TabsTrigger value="messages" className="rounded-xl h-full px-6 font-bold data-[state=active]:bg-primary data-[state=active]:text-white">Messages</TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {role === 'owner' ? (
                <>
                  <StatCard label="Active Listings" val="4" icon={Home} color="text-blue-500" />
                  <StatCard label="Total Leads" val="28" icon={MessageSquare} color="text-purple-500" />
                  <StatCard label="Property Views" val="12.4K" icon={Eye} color="text-green-500" />
                  <StatCard label="Conversion Rate" val="2.4%" icon={TrendingUp} color="text-orange-500" />
                </>
              ) : role === 'admin' ? (
                <>
                  <StatCard label="Total Listings" val="142" icon={Home} color="text-blue-500" />
                  <StatCard label="Pending Approval" val="8" icon={Clock} color="text-orange-500" />
                  <StatCard label="Active Owners" val="24" icon={User} color="text-purple-500" />
                  <StatCard label="New Inquiries" val="45" icon={MessageSquare} color="text-green-500" />
                </>
              ) : (
                <>
                  <StatCard label="Favorites" val="12" icon={Heart} color="text-red-500" />
                  <StatCard label="Visits Requested" val="3" icon={Calendar} color="text-blue-500" />
                  <StatCard label="Messages" val="5" icon={MessageSquare} color="text-purple-500" />
                  <StatCard label="Profile Status" val="80%" icon={ShieldCheck} color="text-green-500" />
                </>
              )}
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-10">
              <div className="lg:col-span-2 space-y-8">
                <Card className="rounded-[32px] border-accent shadow-sm overflow-hidden">
                  <CardHeader className="bg-white border-b border-accent p-8 flex flex-row items-center justify-between">
                    <CardTitle className="text-xl font-headline font-black text-primary">Recent Activity</CardTitle>
                    <Button variant="ghost" className="text-xs font-bold uppercase tracking-widest text-secondary">View All</Button>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="divide-y divide-accent">
                      {[1, 2, 3].map((_, i) => (
                        <div key={i} className="p-8 flex items-center justify-between hover:bg-accent/20 transition-colors">
                          <div className="flex items-center gap-6">
                            <div className="w-14 h-14 rounded-2xl bg-accent flex items-center justify-center shrink-0">
                              <MessageSquare className="w-6 h-6 text-secondary" />
                            </div>
                            <div>
                              <p className="text-sm font-black text-primary mb-1">New Inquiry: Azure Penthouse</p>
                              <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest">Received from John Doe • 2 hours ago</p>
                            </div>
                          </div>
                          <Badge className="bg-secondary/10 text-secondary border-none uppercase text-[10px] font-black h-7 px-3">New Lead</Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
              <div className="space-y-8">
                 <Card className="rounded-[32px] border-accent shadow-sm p-8 bg-primary text-white">
                   <h3 className="text-lg font-headline font-black mb-2">Platform Announcements</h3>
                   <p className="text-sm font-medium text-white/70 mb-6 leading-relaxed">NexKey owner payouts will be processed every Friday starting next month. Ensure your bank details are updated.</p>
                   <Button className="w-full rounded-xl bg-white text-primary font-black h-12">Learn More</Button>
                 </Card>
                 <Card className="rounded-[32px] border-accent shadow-sm p-8 flex flex-col items-center text-center">
                    <div className="w-20 h-20 rounded-full bg-accent flex items-center justify-center mb-6">
                      <User className="w-10 h-10 text-primary" />
                    </div>
                    <h3 className="text-xl font-headline font-black text-primary mb-1">Palm Group</h3>
                    <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest mb-6">Premium Owner Plan</p>
                    <div className="flex gap-2 w-full">
                       <Button variant="outline" className="flex-1 rounded-xl h-11 border-accent font-bold"><Settings className="w-4 h-4 mr-2" /> Edit</Button>
                    </div>
                 </Card>
              </div>
            </div>
          </TabsContent>

          {role === 'owner' && (
            <TabsContent value="listings" className="space-y-6">
              <div className="grid grid-cols-1 gap-4">
                {LISTINGS.map((listing) => (
                  <ListingManagerCard key={listing.id} listing={listing} />
                ))}
              </div>
            </TabsContent>
          )}

          {role === 'owner' && (
            <TabsContent value="leads">
              <div className="bg-white rounded-[32px] border border-accent overflow-hidden shadow-sm">
                 <div className="p-8 border-b border-accent bg-accent/10">
                    <h3 className="text-xl font-headline font-black text-primary">Incoming Inquiries</h3>
                 </div>
                 <div className="divide-y divide-accent">
                    {[
                      { name: 'Alice Smith', property: 'Azure Penthouse', status: 'new', date: 'Oct 12' },
                      { name: 'Bob Johnson', property: 'Oceanfront Villa', status: 'contacted', date: 'Oct 10' },
                      { name: 'Charlie Brown', property: 'Azure Penthouse', status: 'visit_scheduled', date: 'Oct 09' },
                    ].map((lead, i) => (
                      <div key={i} className="p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:bg-accent/20 transition-colors">
                        <div className="flex items-center gap-6">
                          <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-black text-sm">
                            {lead.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                            <h4 className="text-lg font-headline font-black text-primary">{lead.name}</h4>
                            <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest">Interested in {lead.property}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-8">
                           <div className="text-right hidden md:block">
                              <p className="text-sm font-black text-primary">{lead.date}</p>
                              <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">Received</p>
                           </div>
                           <Badge className={`uppercase text-[10px] font-black h-7 px-3 ${
                             lead.status === 'new' ? 'bg-secondary text-white' : 
                             lead.status === 'contacted' ? 'bg-blue-100 text-blue-600' : 
                             'bg-green-100 text-green-600'
                           }`}>
                             {lead.status.replace('_', ' ')}
                           </Badge>
                           <Button size="sm" className="rounded-xl h-10 px-6 font-bold">Manage</Button>
                        </div>
                      </div>
                    ))}
                 </div>
              </div>
            </TabsContent>
          )}

          {role === 'admin' && (
            <TabsContent value="approvals">
               <div className="grid grid-cols-1 gap-6">
                  {[1, 2].map((_, i) => (
                    <Card key={i} className="rounded-[32px] border-accent overflow-hidden shadow-sm flex flex-col md:flex-row">
                      <div className="w-full md:w-64 h-48 relative">
                        <Image src={`https://picsum.photos/seed/p${i}/400/300`} alt="Pending" fill className="object-cover" />
                      </div>
                      <div className="flex-1 p-8">
                        <div className="flex justify-between items-start mb-4">
                           <div>
                             <h4 className="text-xl font-headline font-black text-primary mb-1">Modern Studio Apartment</h4>
                             <p className="text-sm font-medium text-muted-foreground">Submitted by Alex Rivera • Downtown Area</p>
                           </div>
                           <Badge className="bg-orange-100 text-orange-600 border-none h-7 px-3 uppercase text-[10px] font-black">Pending Review</Badge>
                        </div>
                        <div className="flex flex-wrap gap-4 mb-8">
                           <div className="px-4 py-2 bg-accent rounded-xl text-xs font-bold text-primary">$1,200/mo</div>
                           <div className="px-4 py-2 bg-accent rounded-xl text-xs font-bold text-primary">Studio • 45m²</div>
                        </div>
                        <div className="flex gap-3">
                           <Button className="rounded-xl bg-green-500 hover:bg-green-600 text-white font-black px-6 gap-2"><CheckCircle2 className="w-4 h-4" /> Approve</Button>
                           <Button variant="outline" className="rounded-xl border-accent text-destructive hover:bg-destructive/5 font-black px-6 gap-2"><XCircle className="w-4 h-4" /> Reject</Button>
                           <Button variant="ghost" className="rounded-xl font-black px-6">View Details</Button>
                        </div>
                      </div>
                    </Card>
                  ))}
               </div>
            </TabsContent>
          )}

          {role === 'registered_user' && (
            <TabsContent value="favorites">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {LISTINGS.slice(0, 2).map((listing) => (
                  <div key={listing.id} className="relative">
                    <ListingManagerCard listing={listing} isCompact />
                  </div>
                ))}
              </div>
            </TabsContent>
          )}
        </Tabs>
      </div>
      <MobileNav />
    </div>
  );
}

function StatCard({ label, val, icon: Icon, color }: any) {
  return (
    <Card className="rounded-[32px] border-accent shadow-sm p-8 bg-white group hover:border-secondary/20 transition-all">
      <div className={`w-12 h-12 rounded-2xl bg-accent flex items-center justify-center mb-6 transition-transform group-hover:scale-110 ${color}`}>
        <Icon className="w-6 h-6" />
      </div>
      <h3 className="text-3xl font-headline font-black text-primary mb-1">{val}</h3>
      <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">{label}</p>
    </Card>
  );
}

function ListingManagerCard({ listing, isCompact }: { listing: any, isCompact?: boolean }) {
  return (
    <div className={`bg-white rounded-[24px] border border-accent overflow-hidden shadow-sm flex flex-col ${isCompact ? '' : 'md:flex-row'} hover:bg-accent/10 transition-colors`}>
      <div className={`${isCompact ? 'w-full aspect-[16/9]' : 'w-full md:w-48'} relative shrink-0`}>
        <Image src={listing.images[0]} alt={listing.title} fill className="object-cover" />
      </div>
      <div className="flex-1 p-6 flex flex-col justify-between">
        <div className="flex justify-between items-start mb-4">
          <div className="min-w-0">
            <h4 className="text-lg font-headline font-black text-primary truncate mb-1">{listing.title}</h4>
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">${listing.price.toLocaleString()} • {listing.bedrooms} BR • {listing.surface} m²</p>
          </div>
          {!isCompact && (
            <Badge className={`uppercase text-[10px] font-black h-7 px-3 border-none ${
              listing.status === 'published' ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'
            }`}>
              {listing.status}
            </Badge>
          )}
        </div>
        <div className="flex items-center justify-between pt-4 border-t border-accent">
           <div className="flex gap-4">
              <div className="text-center">
                 <p className="text-sm font-black text-primary">{listing.views || 0}</p>
                 <p className="text-[9px] text-muted-foreground uppercase font-black">Views</p>
              </div>
              <div className="text-center">
                 <p className="text-sm font-black text-primary">8</p>
                 <p className="text-[9px] text-muted-foreground uppercase font-black">Leads</p>
              </div>
           </div>
           <div className="flex gap-2">
              <Link href={`/listings/${listing.id}`}>
                <Button variant="ghost" size="sm" className="rounded-xl h-9 px-4 font-bold">View</Button>
              </Link>
              <Button size="sm" className="rounded-xl h-9 px-4 font-bold bg-secondary text-white">Edit</Button>
           </div>
        </div>
      </div>
    </div>
  );
}
