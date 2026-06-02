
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
  Command,
  UserCircle,
  Building2,
  Lock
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
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#FDFDFD] p-6">
      <div className="w-full max-w-[480px] flex flex-col items-center space-y-12">
        
        {/* Logo Section */}
        <div className="flex flex-col items-center text-center space-y-5 animate-in fade-in slide-in-from-top-4 duration-700">
          <div className="w-16 h-16 bg-[#0F172A] text-white rounded-[1.25rem] flex items-center justify-center shadow-[0_20px_40px_rgba(15,23,42,0.15)]">
            <Command className="w-9 h-9" />
          </div>
          <div className="space-y-1.5">
            <h1 className="text-4xl font-headline font-bold text-[#0F172A] tracking-tight">NexKey</h1>
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400">Premium Real Estate Gateway</p>
          </div>
        </div>

        {/* Main Portal Card */}
        <div className="w-full bg-white border border-slate-100 p-10 sm:p-14 rounded-[3.5rem] shadow-[0_40px_80px_rgba(0,0,0,0.03)] transition-all animate-in zoom-in-95 duration-700">
          
          {step === 'role' && (
            <div className="space-y-12">
              <div className="text-center space-y-2.5">
                <h2 className="text-2xl font-bold text-[#0F172A] tracking-tight">Select Access Level</h2>
                <p className="text-sm text-slate-400 font-medium">Choose how you want to enter the platform</p>
              </div>
              
              <div className="space-y-4">
                <RoleCard 
                  icon={UserCircle} 
                  title="Visitor / Buyer" 
                  desc="BROWSE VERIFIED LISTINGS"
                  onClick={() => handleRoleSelect('visitor')}
                />
                <RoleCard 
                  icon={Building2} 
                  title="Property Owner" 
                  desc="MANAGE YOUR PROPERTY PORTFOLIO"
                  onClick={() => handleRoleSelect('owner')}
                />
                <RoleCard 
                  icon={Lock} 
                  title="Administrator" 
                  desc="SYSTEM GOVERNANCE & APPROVALS"
                  onClick={() => handleRoleSelect('admin')}
                />
              </div>
            </div>
          )}

          {step === 'phone' && (
            <form onSubmit={handleSendOtp} className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <button 
                type="button" 
                onClick={() => setStep('role')} 
                className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-[#0F172A] transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Back
              </button>
              
              <div className="text-center space-y-2.5">
                <h2 className="text-2xl font-bold text-[#0F172A] tracking-tight">Verification</h2>
                <p className="text-sm text-slate-400 font-medium">Enter your credentials for {role} access</p>
              </div>
              
              <div className="space-y-5">
                <Label className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#0F172A] ml-1">Phone Number</Label>
                <div className="relative">
                  <span className="absolute left-6 top-1/2 -translate-y-1/2 font-bold text-slate-400">+216</span>
                  <Input 
                    type="tel" 
                    placeholder="00 000 000" 
                    className="h-16 rounded-[1.5rem] pl-16 font-bold text-lg bg-slate-50 border-none focus-visible:ring-2 focus-visible:ring-[#0F172A]/5 transition-all"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    required
                  />
                </div>
              </div>
              
              <Button disabled={isLoading} className="w-full h-16 rounded-[1.5rem] bg-[#0F172A] text-white font-bold text-md gap-3 shadow-[0_20px_40px_rgba(15,23,42,0.1)] hover:shadow-xl hover:scale-[1.01] active:scale-95 transition-all">
                {isLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : "Request Access"}
              </Button>
            </form>
          )}

          {step === 'otp' && (
            <form onSubmit={handleVerify} className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <button 
                type="button" 
                onClick={() => setStep('phone')} 
                className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-[#0F172A] transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Back
              </button>
              
              <div className="text-center space-y-2.5">
                <h2 className="text-2xl font-bold text-[#0F172A] tracking-tight">Confirm Identity</h2>
                <p className="text-sm text-slate-400 font-medium">Enter the secure code sent to your device</p>
              </div>
              
              <div className="space-y-5 text-center">
                <Label className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#0F172A]">Secure Pin</Label>
                <Input 
                  type="text" 
                  maxLength={6}
                  placeholder="000000" 
                  className="h-24 rounded-[2rem] text-center text-5xl font-bold tracking-[0.25em] bg-slate-50 border-none focus-visible:ring-2 focus-visible:ring-secondary/5 transition-all"
                  value={otp}
                  onChange={e => setOtp(e.target.value)}
                  autoFocus
                  required
                />
              </div>
              
              <Button disabled={isLoading} className="w-full h-16 rounded-[1.5rem] bg-secondary text-white font-bold text-md shadow-[0_20px_40px_rgba(var(--secondary),0.2)] hover:shadow-xl hover:scale-[1.01] active:scale-95 transition-all">
                {isLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : "Confirm & Enter"}
              </Button>
            </form>
          )}
        </div>
        
        {/* Footer Branding */}
        <div className="text-center pb-8 opacity-40">
          <p className="text-[9px] font-bold uppercase tracking-[0.4em] text-slate-500">Secure Enterprise Portal • v2.0</p>
        </div>
      </div>
    </div>
  );
}

function RoleCard({ icon: Icon, title, desc, onClick }: any) {
  return (
    <button 
      onClick={onClick} 
      className="w-full group flex items-center gap-6 p-6 rounded-[2rem] border border-slate-50 bg-white hover:border-slate-100 hover:bg-slate-50/30 hover:shadow-lg transition-all text-left"
    >
      <div className="w-14 h-14 rounded-[1.25rem] bg-slate-50 border border-slate-100/50 flex items-center justify-center shrink-0 group-hover:bg-[#0F172A] group-hover:text-white transition-all duration-300 shadow-sm">
        <Icon className="w-6 h-6 stroke-[1.5]" />
      </div>
      <div className="flex-1 space-y-0.5">
        <h3 className="font-bold text-[#0F172A] text-lg transition-colors">{title}</h3>
        <p className="text-[9px] text-slate-400 font-bold uppercase tracking-[0.1em]">{desc}</p>
      </div>
      <ChevronRight className="w-4 h-4 text-slate-200 group-hover:text-[#0F172A] group-hover:translate-x-1 transition-all" />
    </button>
  );
}
