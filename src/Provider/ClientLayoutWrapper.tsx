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
      gsap.registerPlugin(ScrollTrigger);
    };

    // Initialize after initial render
    requestIdleCallback(() => {
      initializeGSAP();
    });
  }, []);

    if (isStudioRoute) {
    return <>{children}</>; 
  }


  return (
    <main className="relative">{children}</main>
  );
}