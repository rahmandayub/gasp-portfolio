"use client";

import { useRef } from "react";
import { usePathname } from "next/navigation";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

gsap.registerPlugin(useGSAP);

export function PageTransitions() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useGSAP(
    () => {
      if (!overlayRef.current) return;

      const tl = gsap.timeline({ defaults: { ease: "power3.inOut" } });

      tl.fromTo(
        overlayRef.current,
        { scaleY: 0, transformOrigin: "top" },
        { scaleY: 1, transformOrigin: "bottom", duration: 0.2 }
      );

      tl.to(overlayRef.current, {
        scaleY: 0,
        transformOrigin: "top",
        duration: 0.2,
        delay: 0.05,
      });
    },
    { scope: overlayRef, dependencies: [pathname] }
  );

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[100] bg-yellow pointer-events-none origin-top"
    />
  );
}
