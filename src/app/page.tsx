"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from '@/hooks/use-toast';
import { 
  Smartphone, 
  ShieldCheck, 
  Loader2, 
  User, 
  Home, 
  ShieldAlert,
  ChevronRight,
  ArrowLeft,
  Command
} from 'lucide-react';
import { cn } from '@/lib/utils';

type AuthRole = 'visitor' | 'owner' | 'admin';

export default function LoginGateway() {
  const [role, setRole] = useState<AuthRole | null>(null);
  const [step, setStep] = useState<'role' | 'phone' | 'otp'>('role');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleRoleSelect = (selectedRole: AuthRole) => {
    setRole(selectedRole);
    setStep('phone');
  };

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone) return;
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStep('otp');
      toast({ title: "Secure Access", description: `Verification code sent to ${phone}` });
    }, 1000);
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!otp) return;
    setIsLoading(true);
    
    setTimeout(() => {
      setIsLoading(false);
      toast({ title: "Success", description: `Authorized as ${role}` });
      
      switch(role) {
        case 'visitor': router.push('/listings'); break;
        case 'owner': router.push('/dashboard'); break;
        case 'admin': router.push('/admin'); break;
        default: router.push('/listings');
      }
    }, 1200);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#FDFDFD] p-6">
      <div className="w-full max-w-[440px] space-y-12">
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="w-14 h-14 bg-primary text-white rounded-2xl flex items-center justify-center shadow-lg">
            <Command className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl font-headline font-bold text-primary tracking-tight">NexKey</h1>
            <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mt-2">Premium Real Estate Gateway</p>
          </div>
        </div>

        <div className="bg-white border border-slate-100 p-10 rounded-[2rem] shadow-sm">
          {step === 'role' && (
            <div className="space-y-8">
              <div className="text-center">
                <h2 className="text-xl font-bold text-primary">Select Access Level</h2>
                <p className="text-sm text-muted-foreground mt-1">Choose how you want to enter the platform</p>
              </div>
              <div className="space-y-3">
                <RoleCard 
                  icon={User} 
                  title="Visitor / Buyer" 
                  desc="Browse verified listings"
                  onClick={() => handleRoleSelect('visitor')}
                />
                <RoleCard 
                  icon={Home} 
                  title="Property Owner" 
                  desc="Manage your property portfolio"
                  onClick={() => handleRoleSelect('owner')}
                />
                <RoleCard 
                  icon={ShieldAlert} 
                  title="Administrator" 
                  desc="System governance & approvals"
                  onClick={() => handleRoleSelect('admin')}
                />
              </div>
            </div>
          )}

          {step === 'phone' && (
            <form onSubmit={handleSendOtp} className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
              <button type="button" onClick={() => setStep('role')} className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">
                <ArrowLeft className="w-3.5 h-3.5" /> Back
              </button>
              <div className="text-center">
                <h2 className="text-xl font-bold text-primary">Verification</h2>
                <p className="text-sm text-muted-foreground mt-1">Enter your phone number for {role} access</p>
              </div>
              <div className="space-y-4">
                <Label className="text-[10px] font-bold uppercase tracking-widest text-primary ml-1">Phone Number</Label>
                <div className="relative">
                  <span className="absolute left-5 top-1/2 -translate-y-1/2 font-bold text-muted-foreground">+216</span>
                  <Input 
                    type="tel" 
                    placeholder="00 000 000" 
                    className="h-14 rounded-xl pl-16 font-bold text-md bg-slate-50 border-none focus-visible:ring-1 focus-visible:ring-secondary/20"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    required
                  />
                </div>
              </div>
              <Button disabled={isLoading} className="w-full h-14 rounded-xl bg-primary text-white font-bold text-md gap-2">
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Request Access"}
              </Button>
            </form>
          )}

          {step === 'otp' && (
            <form onSubmit={handleVerify} className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
              <button type="button" onClick={() => setStep('phone')} className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">
                <ArrowLeft className="w-3.5 h-3.5" /> Back
              </button>
              <div className="text-center">
                <h2 className="text-xl font-bold text-primary">Confirm Access</h2>
                <p className="text-sm text-muted-foreground mt-1">Enter the 6-digit code sent to your device</p>
              </div>
              <div className="space-y-4 text-center">
                <Label className="text-[10px] font-bold uppercase tracking-widest text-primary">Verification Code</Label>
                <Input 
                  type="text" 
                  maxLength={6}
                  placeholder="000000" 
                  className="h-20 rounded-2xl text-center text-3xl font-bold tracking-[0.2em] bg-slate-50 border-none focus-visible:ring-1 focus-visible:ring-secondary/20"
                  value={otp}
                  onChange={e => setOtp(e.target.value)}
                  autoFocus
                  required
                />
              </div>
              <Button disabled={isLoading} className="w-full h-14 rounded-xl bg-secondary text-white font-bold text-md">
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Confirm Identity"}
              </Button>
            </form>
          )}
        </div>
        
        <div className="text-center">
          <p className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground/40">Secure Enterprise Portal • v2.0</p>
        </div>
      </div>
    </div>
  );
}

function RoleCard({ icon: Icon, title, desc, onClick }: any) {
  return (
    <button onClick={onClick} className="w-full group flex items-center gap-4 p-5 rounded-2xl border border-slate-100 bg-white hover:border-secondary hover:bg-slate-50 transition-all text-left">
      <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
        <Icon className="w-6 h-6" />
      </div>
      <div className="flex-1">
        <h3 className="font-bold text-primary group-hover:text-secondary transition-colors text-sm">{title}</h3>
        <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-wider">{desc}</p>
      </div>
      <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-secondary transition-all" />
    </button>
  );
}
