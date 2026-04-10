"use client";

import Link from "next/link";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ReactNode } from "react";

gsap.registerPlugin(useGSAP);

interface BrutalistButtonProps {
  href?: string;
  onClick?: () => void;
  children: ReactNode;
  variant?: "default" | "yellow" | "blue" | "red";
  size?: "sm" | "md" | "lg";
  external?: boolean;
}

const variantStyles: Record<string, string> = {
  default: "bg-white text-black hover:bg-gray-100",
  yellow: "bg-yellow text-black hover:bg-yellow/90",
  blue: "bg-blue text-white hover:bg-blue/90",
  red: "bg-red text-white hover:bg-red/90",
};

const sizeStyles: Record<string, string> = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-5 py-2.5 text-base",
  lg: "px-8 py-4 text-lg",
};

export function BrutalistButton({
  href,
  onClick,
  children,
  variant = "default",
  size = "md",
  external = false,
}: BrutalistButtonProps) {
  const btnRef = useRef<HTMLButtonElement | HTMLAnchorElement>(null);

  useGSAP(
    () => {
      if (!btnRef.current) return;

      const el = btnRef.current;

      const handleEnter = () => {
        gsap.to(el, {
          x: 2,
          y: 2,
          boxShadow: "2px 2px 0px #1A1A1A",
          duration: 0.15,
          ease: "power2.out",
        });
      };

      const handleLeave = () => {
        gsap.to(el, {
          x: 0,
          y: 0,
          boxShadow: "4px 4px 0px #1A1A1A",
          duration: 0.15,
          ease: "power2.out",
        });
      };

      const handleDown = () => {
        gsap.to(el, {
          x: 4,
          y: 4,
          boxShadow: "0px 0px 0px #1A1A1A",
          duration: 0.1,
          ease: "power2.out",
        });
      };

      const handleUp = () => {
        gsap.to(el, {
          x: 2,
          y: 2,
          boxShadow: "2px 2px 0px #1A1A1A",
          duration: 0.15,
          ease: "power2.out",
        });
      };

      el.addEventListener("mouseenter", handleEnter);
      el.addEventListener("mouseleave", handleLeave);
      el.addEventListener("mousedown", handleDown);
      el.addEventListener("mouseup", handleUp);

      return () => {
        el.removeEventListener("mouseenter", handleEnter);
        el.removeEventListener("mouseleave", handleLeave);
        el.removeEventListener("mousedown", handleDown);
        el.removeEventListener("mouseup", handleUp);
      };
    },
    { scope: btnRef }
  );

  const baseClasses =
    "inline-block font-heading font-bold border-[3px] border-black transition-colors duration-150 cursor-pointer select-none";

  if (href) {
    return (
      <Link
        href={href}
        ref={btnRef as React.Ref<HTMLAnchorElement>}
        className={`${baseClasses} ${variantStyles[variant]} ${sizeStyles[size]}`}
        style={{ boxShadow: "4px 4px 0px #1A1A1A" }}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      ref={btnRef as React.Ref<HTMLButtonElement>}
      className={`${baseClasses} ${variantStyles[variant]} ${sizeStyles[size]}`}
      style={{ boxShadow: "4px 4px 0px #1A1A1A" }}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
