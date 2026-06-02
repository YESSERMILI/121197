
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
  ArrowLeft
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
    // Mocking OTP send
    setTimeout(() => {
      setIsLoading(false);
      setStep('otp');
      toast({ title: "OTP Sent", description: `A 6-digit code has been sent to ${phone}` });
    }, 1200);
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!otp) return;
    setIsLoading(true);
    
    // Mocking verification and role-based redirect
    setTimeout(() => {
      setIsLoading(false);
      toast({ title: "Authenticated", description: "Welcome to NexKey Real Estate Platform." });
      
      switch(role) {
        case 'visitor':
          router.push('/listings');
          break;
        case 'owner':
          router.push('/dashboard');
          break;
        case 'admin':
          router.push('/admin');
          break;
        default:
          router.push('/listings');
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-[420px] bg-white rounded-[40px] shadow-[0_20px_80px_rgba(0,0,0,0.06)] border border-accent/50 p-8 md:p-10 relative overflow-hidden">
        
        {/* Logo Section */}
        <div className="flex flex-col items-center mb-10 text-center">
          <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center mb-4">
            <span className="text-white font-headline text-2xl font-bold">N</span>
          </div>
          <h1 className="text-3xl font-headline font-black text-primary tracking-tighter">NexKey</h1>
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground mt-1">Real Estate Platform</p>
        </div>

        {step === 'role' && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-headline font-black text-primary mb-2">Welcome Back</h2>
              <p className="text-sm font-medium text-muted-foreground">Select your identity to continue</p>
            </div>
            
            <div className="space-y-3">
              <RoleCard 
                icon={User} 
                title="Visitor / Buyer" 
                desc="Search apartments & save favorites"
                onClick={() => handleRoleSelect('visitor')}
              />
              <RoleCard 
                icon={Home} 
                title="Property Owner" 
                desc="Manage listings & receive leads"
                onClick={() => handleRoleSelect('owner')}
              />
              <RoleCard 
                icon={ShieldAlert} 
                title="Administrator" 
                desc="Full system control & approvals"
                onClick={() => handleRoleSelect('admin')}
              />
            </div>
          </div>
        )}

        {step === 'phone' && (
          <form onSubmit={handleSendOtp} className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
            <button 
              type="button" 
              onClick={() => setStep('role')}
              className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Back to roles
            </button>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-accent rounded-3xl flex items-center justify-center mx-auto mb-6">
                <Smartphone className="w-8 h-8 text-secondary" />
              </div>
              <h2 className="text-2xl font-headline font-black text-primary mb-2">Phone Security</h2>
              <p className="text-sm font-medium text-muted-foreground leading-relaxed">
                Enter your mobile number to receive a secure access code.
              </p>
            </div>

            <div className="space-y-2">
              <Label className="text-[10px] font-black uppercase tracking-[0.2em] ml-1 text-primary">Phone Number</Label>
              <div className="relative">
                <span className="absolute left-6 top-1/2 -translate-y-1/2 text-lg font-black text-primary/40">+1</span>
                <Input 
                  type="tel" 
                  placeholder="555-000-0000" 
                  className="bg-accent/50 border-none h-16 rounded-2xl pl-16 text-lg font-black shadow-sm"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  required
                />
              </div>
            </div>

            <Button 
              className="w-full h-16 rounded-3xl bg-primary text-white font-black text-lg gap-3 shadow-2xl shadow-primary/10"
              disabled={isLoading}
            >
              {isLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : 'Send OTP'}
              <ChevronRight className="w-5 h-5" />
            </Button>
          </form>
        )}

        {step === 'otp' && (
          <form onSubmit={handleVerify} className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
             <button 
              type="button" 
              onClick={() => setStep('phone')}
              className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Use different number
            </button>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-50 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <ShieldCheck className="w-8 h-8 text-green-500" />
              </div>
              <h2 className="text-2xl font-headline font-black text-primary mb-2">Verify Identity</h2>
              <p className="text-sm font-medium text-muted-foreground">
                Sent to {phone}
              </p>
            </div>

            <div className="space-y-2">
              <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-center w-full block text-primary">Verification Code</Label>
              <Input 
                type="text" 
                maxLength={6}
                placeholder="000000" 
                className="bg-accent/50 border-none h-20 rounded-2xl text-center text-4xl font-black tracking-[0.5em] focus:ring-secondary/20"
                value={otp}
                onChange={e => setOtp(e.target.value)}
                autoFocus
                required
              />
            </div>

            <Button 
              className="w-full h-16 rounded-3xl bg-secondary text-white font-black text-lg shadow-2xl shadow-secondary/20"
              disabled={isLoading}
            >
              {isLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : 'Verify & Login'}
            </Button>
            
            <p className="text-center text-xs font-bold text-muted-foreground">
              Didn't receive code? <button type="button" className="text-secondary underline underline-offset-4">Resend</button>
            </p>
          </form>
        )}

        <div className="mt-12 pt-10 border-t border-accent text-center">
          <p className="text-[9px] text-muted-foreground/50 font-black uppercase tracking-[0.3em]">
            Secured by NexKey Identity v2.0
          </p>
        </div>
      </div>
    </div>
  );
}

function RoleCard({ icon: Icon, title, desc, onClick }: any) {
  return (
    <button 
      onClick={onClick}
      className="w-full flex items-center gap-6 p-6 rounded-[24px] border border-accent hover:border-secondary/30 hover:bg-secondary/5 hover:scale-[1.02] active:scale-[0.98] transition-all text-left group"
    >
      <div className="w-12 h-12 rounded-2xl bg-accent group-hover:bg-white flex items-center justify-center shrink-0 transition-colors shadow-sm">
        <Icon className="w-6 h-6 text-primary group-hover:text-secondary" />
      </div>
      <div>
        <h3 className="font-headline font-black text-primary leading-tight">{title}</h3>
        <p className="text-[11px] font-medium text-muted-foreground mt-0.5">{desc}</p>
      </div>
      <ChevronRight className="w-5 h-5 ml-auto text-accent-foreground/20 group-hover:text-secondary group-hover:translate-x-1 transition-all" />
    </button>
  );
}
