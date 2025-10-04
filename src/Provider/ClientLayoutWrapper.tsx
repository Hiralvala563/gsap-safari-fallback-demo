"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ClientLayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isStudioRoute = pathname.startsWith('/studio');

  useEffect(() => {
    // Load GSAP only when needed
    const initializeGSAP = async () => {
      const [{ default: gsap }, { default: ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger")
      ]);
      // Register ScrollTrigger plugin
      gsap.registerPlugin(ScrollTrigger);
      console.log("GSAP and ScrollTrigger initialized.");
    };

    // 1. Implement a cross-browser deferral mechanism (Feature Detection)
    const deferTask = (task: () => void) => {
      if (typeof window.requestIdleCallback === 'function') {
        // OPTIMAL: Use requestIdleCallback where supported
        window.requestIdleCallback(task, { timeout: 2000 });
      } else {
        // FALLBACK: Use setTimeout for Safari and unsupported browsers
        console.warn("requestIdleCallback unsupported. Falling back to setTimeout for GSAP init.");
        window.setTimeout(task, 100); 
      }
    };

    // 2. Execute the initialization safely
    deferTask(initializeGSAP);
    
  }, []);

  if (isStudioRoute) {
    return <>{children}</>; 
  }

  return (
    <main className="relative">{children}</main>
  );
}