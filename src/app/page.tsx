"use client";

import { useState, useEffect } from 'react';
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
  Sparkles,
  Command
} from 'lucide-react';
import { cn } from '@/lib/utils';
import Image from 'next/image';

type AuthRole = 'visitor' | 'owner' | 'admin';

export default function LoginGateway() {
  const [role, setRole] = useState<AuthRole | null>(null);
  const [step, setStep] = useState<'role' | 'phone' | 'otp'>('role');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [mounted, setMounted] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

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
      toast({ title: "Secure Access", description: `OTP generated for ${phone}` });
    }, 1200);
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!otp) return;
    setIsLoading(true);
    
    setTimeout(() => {
      setIsLoading(false);
      toast({ title: "Identity Verified", description: `Accessing ${role} ecosystem...` });
      
      switch(role) {
        case 'visitor': router.push('/listings'); break;
        case 'owner': router.push('/dashboard'); break;
        case 'admin': router.push('/admin'); break;
        default: router.push('/listings');
      }
    }, 1500);
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen relative flex items-center justify-center overflow-hidden bg-[#050B1A]">
      {/* Cinematic Background */}
      <div className="absolute inset-0 z-0">
        <Image 
          src="https://picsum.photos/seed/luxury-night/1920/1080" 
          alt="Luxury Backdrop" 
          fill 
          className="object-cover opacity-30 scale-105 blur-[2px]"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#050B1A] via-transparent to-[#050B1A] opacity-90" />
        {/* Animated Blob */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-secondary/10 rounded-full blur-[100px] animate-float" style={{ animationDelay: '-4s' }} />
      </div>

      <div className="relative z-10 w-full max-w-7xl px-4 md:px-8 flex flex-col items-center">
        {/* Logo Section */}
        <div className="flex flex-col items-center mb-16 text-center animate-in fade-in slide-in-from-top-8 duration-1000">
          <div className="w-16 h-16 glass-panel rounded-2xl flex items-center justify-center mb-6 shadow-2xl shadow-primary/20">
            <Command className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-5xl md:text-6xl font-headline font-black text-white tracking-tighter text-glow-primary">
            NexKey <span className="text-primary/80">OS</span>
          </h1>
          <p className="text-[11px] font-black uppercase tracking-[0.5em] text-muted-foreground/60 mt-4 ml-2">
            Urban Real Estate Ecosystem
          </p>
        </div>

        <div className="w-full max-w-3xl">
          {step === 'role' && (
            <div className="space-y-12 animate-in fade-in zoom-in-95 duration-1000">
              <div className="text-center space-y-2">
                <h2 className="text-2xl font-headline font-black text-white">Immersive Gateway</h2>
                <p className="text-sm font-medium text-muted-foreground">Define your access level to the platform</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <RoleCard 
                  icon={User} 
                  title="Visitor" 
                  desc="Search apartments & save portfolio favorites"
                  color="blue"
                  onClick={() => handleRoleSelect('visitor')}
                />
                <RoleCard 
                  icon={Home} 
                  title="Owner" 
                  desc="Manage your property assets & track leads"
                  color="green"
                  onClick={() => handleRoleSelect('owner')}
                />
                <RoleCard 
                  icon={ShieldAlert} 
                  title="Admin" 
                  desc="Full governance, approvals & system oversight"
                  color="purple"
                  onClick={() => handleRoleSelect('admin')}
                />
              </div>
            </div>
          )}

          {(step === 'phone' || step === 'otp') && (
            <div className="max-w-md mx-auto w-full glass-panel p-10 md:p-12 rounded-[3rem] animate-in fade-in slide-in-from-bottom-8 duration-700">
              {step === 'phone' ? (
                <form onSubmit={handleSendOtp} className="space-y-8">
                  <button 
                    type="button" 
                    onClick={() => setStep('role')}
                    className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:text-white transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" /> Back to roles
                  </button>
                  
                  <div className="text-center">
                    <div className="w-20 h-20 glass-panel rounded-[2rem] flex items-center justify-center mx-auto mb-6 shadow-inner">
                      <Smartphone className="w-10 h-10 text-primary" />
                    </div>
                    <h2 className="text-2xl font-headline font-black text-white">Device Access</h2>
                    <p className="text-sm font-medium text-muted-foreground mt-2">
                      Secure verification for {role} access
                    </p>
                  </div>

                  <div className="space-y-3">
                    <Label className="text-[10px] font-black uppercase tracking-[0.3em] text-primary ml-1">Cellular Link</Label>
                    <div className="relative group">
                      <span className="absolute left-6 top-1/2 -translate-y-1/2 text-lg font-black text-white/20">+1</span>
                      <Input 
                        type="tel" 
                        placeholder="000 000 0000" 
                        className="bg-white/5 border-white/10 h-16 rounded-2xl pl-16 text-xl font-black focus:border-primary/50 focus:ring-primary/20 transition-all text-white"
                        value={phone}
                        onChange={e => setPhone(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <Button 
                    className="w-full h-16 rounded-[1.5rem] bg-primary hover:bg-primary/90 text-white font-black text-lg gap-3 shadow-2xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
                    disabled={isLoading}
                  >
                    {isLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : 'Request Token'}
                    <ChevronRight className="w-5 h-5" />
                  </Button>
                </form>
              ) : (
                <form onSubmit={handleVerify} className="space-y-8">
                   <button 
                    type="button" 
                    onClick={() => setStep('phone')}
                    className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:text-white transition-colors"
                  >
                    <ArrowLeft className="w-4 h-4" /> Change number
                  </button>

                  <div className="text-center">
                    <div className="w-20 h-20 bg-secondary/10 rounded-[2rem] flex items-center justify-center mx-auto mb-6 glass-panel">
                      <ShieldCheck className="w-10 h-10 text-secondary" />
                    </div>
                    <h2 className="text-2xl font-headline font-black text-white">Authorization</h2>
                    <p className="text-sm font-medium text-muted-foreground">
                      Token transmitted to {phone}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <Label className="text-[10px] font-black uppercase tracking-[0.3em] text-center w-full block text-primary">6-Digit Code</Label>
                    <Input 
                      type="text" 
                      maxLength={6}
                      placeholder="000000" 
                      className="bg-white/5 border-white/10 h-24 rounded-3xl text-center text-5xl font-black tracking-[0.4em] focus:border-secondary/50 focus:ring-secondary/20 transition-all text-white placeholder:text-white/10"
                      value={otp}
                      onChange={e => setOtp(e.target.value)}
                      autoFocus
                      required
                    />
                  </div>

                  <Button 
                    className="w-full h-16 rounded-[1.5rem] bg-secondary hover:bg-secondary/90 text-white font-black text-lg shadow-2xl shadow-secondary/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
                    disabled={isLoading}
                  >
                    {isLoading ? <Loader2 className="w-6 h-6 animate-spin" /> : 'Confirm Identity'}
                  </Button>
                </form>
              )}
            </div>
          )}
        </div>

        <div className="mt-20 flex flex-col items-center gap-4 animate-in fade-in duration-1000 delay-500">
          <p className="text-[10px] text-muted-foreground/30 font-black uppercase tracking-[0.5em]">
            Encrypted by UrbanReal v2.0
          </p>
          <div className="flex gap-8 text-[9px] font-black uppercase tracking-widest text-muted-foreground/40">
            <button className="hover:text-primary transition-colors">Security Protocol</button>
            <button className="hover:text-primary transition-colors">Network Status</button>
            <button className="hover:text-primary transition-colors">Privacy Cloud</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function RoleCard({ icon: Icon, title, desc, color, onClick }: any) {
  const colorMap = {
    blue: 'hover:border-primary/50 group-hover:shadow-primary/20',
    green: 'hover:border-secondary/50 group-hover:shadow-secondary/20',
    purple: 'hover:border-purple-500/50 group-hover:shadow-purple-500/20'
  };

  const iconBgMap = {
    blue: 'bg-primary/10 text-primary',
    green: 'bg-secondary/10 text-secondary',
    purple: 'bg-purple-500/10 text-purple-500'
  };

  return (
    <button 
      onClick={onClick}
      className={cn(
        "group w-full flex flex-col items-start p-8 glass-card hover:-translate-y-2 active:scale-95 duration-500 text-left relative overflow-hidden",
        colorMap[color as keyof typeof colorMap]
      )}
    >
      <div className={cn(
        "w-14 h-14 rounded-2xl flex items-center justify-center mb-10 transition-transform group-hover:scale-110",
        iconBgMap[color as keyof typeof iconBgMap]
      )}>
        <Icon className="w-7 h-7" />
      </div>
      <div>
        <h3 className="text-2xl font-headline font-black text-white mb-3 tracking-tighter">{title}</h3>
        <p className="text-xs font-medium text-muted-foreground leading-relaxed">{desc}</p>
      </div>
      <div className="mt-8 flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-white opacity-0 group-hover:opacity-100 transition-opacity">
        Initialize <ChevronRight className="w-3 h-3" />
      </div>
      {/* Decorative Glow */}
      <div className={cn(
        "absolute -bottom-10 -right-10 w-32 h-32 blur-[60px] opacity-0 group-hover:opacity-20 transition-opacity",
        color === 'blue' ? 'bg-primary' : color === 'green' ? 'bg-secondary' : 'bg-purple-500'
      )} />
    </button>
  );
}