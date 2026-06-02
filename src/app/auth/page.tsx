
"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AuthRedirect() {
  const router = useRouter();

  useEffect(() => {
    // Auth logic is now handled in the root page.tsx (Login Gateway)
    router.replace('/');
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center font-black uppercase tracking-[0.3em] text-muted-foreground">
      Redirecting to login...
    </div>
  );
}
