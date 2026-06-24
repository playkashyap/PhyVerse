"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function WorldsGrid() {
  const worlds = [
    {
      title: "Motion Meadow",
      subject: "Kinematics",
      description: "projectiles and motion in 1D & 2D.",
      themeColor: "var(--color-brand-green)",
      badgeBg: "rgba(34, 197, 94, 0.08)",
      badgeText: "var(--color-brand-green)",
      link: "/#motion-meadow",
      graphic: (
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 120 90" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="120" height="90" fill="var(--color-brand-green)" fillOpacity="0.05" />
          {/* Hills */}
          <path d="M -10 90 Q 30 65 70 80 T 130 75 L 130 90 Z" fill="var(--color-brand-green)" fillOpacity="0.25" />
          <path d="M -10 90 Q 40 78 80 72 T 130 85 L 130 90 Z" fill="var(--color-brand-green)" fillOpacity="0.45" />
          {/* Trees */}
          <rect x="25" y="65" width="2" height="12" fill="#78350F" />
          <circle cx="26" cy="61" r="7" fill="var(--color-brand-green)" />
          <rect x="85" y="62" width="2" height="14" fill="#78350F" />
          <circle cx="86" cy="56" r="8" fill="var(--color-brand-green)" opacity="0.8" />
          {/* Cloud */}
          <path d="M 45 42 Q 52 38 58 42 T 70 42 A 5 5 0 0 1 70 47 L 45 47 Z" fill="#FFFFFF" opacity="0.9" />
          {/* Sun */}
          <circle cx="100" cy="22" r="6" fill="var(--color-brand-yellow)" />
        </svg>
      )
    },
    {
      title: "Force Factory",
      subject: "Forces",
      description: "Newton's laws, friction and more.",
      themeColor: "var(--color-brand-orange)",
      badgeBg: "rgba(251, 146, 60, 0.08)",
      badgeText: "var(--color-brand-orange)",
      link: "/#force-factory",
      graphic: (
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 120 90" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="120" height="90" fill="var(--color-brand-orange)" fillOpacity="0.05" />
          {/* Factory Silhouette */}
          <path d="M 20 80 L 20 55 L 45 65 L 45 55 L 70 65 L 70 50 L 95 65 L 95 80 Z" fill="#E2E8F0" stroke="var(--color-brand-muted)" strokeWidth="1.5" />
          {/* Chimneys */}
          <rect x="26" y="38" width="6" height="20" fill="var(--color-brand-muted)" />
          <rect x="36" y="38" width="6" height="24" fill="var(--color-brand-muted)" />
          {/* Smoke */}
          <circle cx="29" cy="30" r="4" fill="#E2E8F0" opacity="0.8" />
          <circle cx="33" cy="22" r="5" fill="#F1F5F9" opacity="0.6" />
          <circle cx="39" cy="28" r="4.5" fill="#E2E8F0" opacity="0.8" />
          {/* Gears */}
          <circle cx="78" cy="65" r="9" stroke="var(--color-brand-orange)" strokeWidth="2" strokeDasharray="3 2" />
          <circle cx="78" cy="65" r="4" fill="var(--color-brand-orange)" />
        </svg>
      )
    },
    {
      title: "Gravity Garden",
      subject: "Gravity",
      description: "orbits, and planetary motion.",
      themeColor: "var(--color-brand-purple)",
      badgeBg: "rgba(108, 99, 255, 0.08)",
      badgeText: "var(--color-brand-purple)",
      link: "/#gravity-garden",
      graphic: (
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 120 90" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="120" height="90" fill="var(--color-brand-purple)" fillOpacity="0.05" />
          {/* Space theme details */}
          <circle cx="60" cy="45" r="14" fill="var(--color-brand-purple)" fillOpacity="0.8" />
          <ellipse cx="60" cy="45" rx="24" ry="7" stroke="var(--color-brand-blue)" strokeWidth="2" fill="none" transform="rotate(-15 60 45)" />
          <circle cx="30" cy="25" r="2" fill="var(--color-brand-yellow)" />
          <circle cx="95" cy="65" r="1.5" fill="var(--color-brand-yellow)" />
          {/* Small stars */}
          <path d="M 80 20 L 82 22 L 80 24 L 78 22 Z" fill="var(--color-brand-purple)" />
          <path d="M 40 70 L 42 72 L 40 74 L 38 72 Z" fill="var(--color-brand-blue)" />
        </svg>
      )
    },
    {
      title: "Circuit City",
      subject: "Electricity",
      description: "circuits, voltage and current.",
      themeColor: "var(--color-brand-blue)",
      badgeBg: "rgba(92, 200, 255, 0.08)",
      badgeText: "var(--color-brand-blue)",
      link: "/#circuit-city",
      graphic: (
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 120 90" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="120" height="90" fill="var(--color-brand-blue)" fillOpacity="0.05" />
          {/* Buildings */}
          <rect x="20" y="45" width="18" height="35" rx="2" fill="var(--color-brand-blue)" fillOpacity="0.3" stroke="var(--color-brand-blue)" strokeOpacity="0.6" strokeWidth="1.5" />
          <rect x="44" y="30" width="22" height="50" rx="2" fill="var(--color-brand-blue)" fillOpacity="0.6" stroke="var(--color-brand-blue)" strokeWidth="1.5" />
          <rect x="72" y="40" width="20" height="40" rx="2" fill="var(--color-brand-blue)" fillOpacity="0.3" stroke="var(--color-brand-blue)" strokeOpacity="0.6" strokeWidth="1.5" />
          {/* Circuit traces */}
          <path d="M 29 45 L 29 25 L 44 25" stroke="var(--color-brand-blue)" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          <circle cx="44" cy="25" r="2" fill="var(--color-brand-blue)" />
          <path d="M 82 40 L 82 20 L 66 20" stroke="var(--color-brand-blue)" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          <circle cx="66" cy="20" r="2" fill="var(--color-brand-blue)" />
        </svg>
      )
    },
    {
      title: "Wave Harbor",
      subject: "Waves",
      description: "sound, frequency and more.",
      themeColor: "var(--color-brand-blue)",
      badgeBg: "rgba(92, 200, 255, 0.08)",
      badgeText: "var(--color-brand-blue)",
      link: "/#wave-harbor",
      graphic: (
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 120 90" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="120" height="90" fill="var(--color-brand-blue)" fillOpacity="0.05" />
          {/* Waves */}
          <path d="M -10 65 Q 20 58 50 65 T 110 65 T 130 65 L 130 90 L -10 90 Z" fill="var(--color-brand-blue)" fillOpacity="0.3" />
          <path d="M -10 72 Q 25 66 60 72 T 130 72 L 130 90 L -10 90 Z" fill="var(--color-brand-blue)" fillOpacity="0.7" />
          {/* Buoy */}
          <g transform="translate(60, 56)">
            <rect x="-4" y="-8" width="8" height="8" rx="1" fill="var(--color-brand-orange)" />
            <line x1="0" y1="-8" x2="0" y2="-14" stroke="var(--color-brand-text)" strokeWidth="1.5" />
            <circle cx="0" cy="-14" r="2" fill="var(--color-brand-pink)" />
          </g>
        </svg>
      )
    },
    {
      title: "Optics Valley",
      subject: "Light",
      description: "lenses, mirrors and more.",
      themeColor: "var(--color-brand-pink)",
      badgeBg: "rgba(236, 72, 153, 0.08)",
      badgeText: "var(--color-brand-pink)",
      link: "/#optics-valley",
      graphic: (
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 120 90" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="120" height="90" fill="var(--color-brand-pink)" fillOpacity="0.05" />
          {/* Prism */}
          <polygon points="60,25 35,70 85,70" fill="var(--color-brand-pink)" fillOpacity="0.25" stroke="var(--color-brand-pink)" strokeWidth="2.5" strokeLinejoin="round" />
          {/* Light Beam */}
          <line x1="10" y1="52" x2="48" y2="52" stroke="var(--color-brand-background)" strokeWidth="3" strokeLinecap="round" />
          {/* Dispersed Rainbow */}
          <polygon points="72,50 110,36 110,68 72,54" fill="url(#rainbow-grad-world)" opacity="0.8" />
          <defs>
            <linearGradient id="rainbow-grad-world" x1="72" y1="52" x2="110" y2="52" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--color-brand-pink)" />
              <stop offset="20%" stopColor="var(--color-brand-pink)" />
              <stop offset="40%" stopColor="var(--color-brand-yellow)" />
              <stop offset="60%" stopColor="var(--color-brand-green)" />
              <stop offset="80%" stopColor="var(--color-brand-blue)" />
              <stop offset="100%" stopColor="var(--color-brand-purple)" />
            </linearGradient>
          </defs>
        </svg>
      )
    },
    {
      title: "Space Dock",
      subject: "Rockets",
      description: "satellites and space physics.",
      themeColor: "var(--color-brand-purple)",
      badgeBg: "rgba(108, 99, 255, 0.08)",
      badgeText: "var(--color-brand-purple)",
      link: "/#space-dock",
      graphic: (
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 120 90" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="120" height="90" fill="var(--color-brand-purple)" fillOpacity="0.05" />
          {/* Rocket */}
          <g transform="translate(60, 42) rotate(45)">
            <rect x="-6" y="-14" width="12" height="28" rx="3" fill="var(--color-brand-green)" fillOpacity="0.3" stroke="var(--color-brand-purple)" strokeWidth="1.5" />
            <polygon points="0,-22 -7,-14 7,-14" fill="var(--color-brand-pink)" />
            {/* Flame */}
            <path d="M -4 14 L 0 24 L 4 14 Z" fill="var(--color-brand-orange)" />
          </g>
          {/* Satellite */}
          <circle cx="26" cy="30" r="4" fill="var(--color-brand-blue)" stroke="var(--color-brand-purple)" strokeWidth="1.5" />
          <line x1="18" y1="30" x2="34" y2="30" stroke="var(--color-brand-purple)" strokeWidth="1.5" />
          <rect x="14" y="27" width="4" height="6" fill="var(--color-brand-yellow)" />
          <rect x="34" y="27" width="4" height="6" fill="var(--color-brand-yellow)" />
        </svg>
      )
    }
  ];

  return (
    <section id="explore" className="py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Row Header with Title and Link */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-brand-border/60">
          <h2 className="text-2xl sm:text-3xl font-black text-brand-text tracking-tight">
            Explore Physics Worlds
          </h2>
          <Link
            href="/#explore"
            className="text-xs sm:text-sm font-black text-brand-purple hover:text-brand-purple/80 hover:underline flex items-center gap-1.5 transition-colors"
          >
            <span>View all worlds</span>
            <ArrowRight className="size-4" />
          </Link>
        </div>

        {/* Responsive Centered Flex Grid */}
        <div className="flex flex-wrap justify-center gap-4">
          {worlds.map((world, idx) => (
            <div
              key={idx}
              className="bg-white border-2 border-brand-border rounded-2xl p-4 shadow-xs hover:shadow-md transition-all hover:-translate-y-1 flex flex-col justify-between items-start min-h-[300px] w-full sm:w-[calc(50%-8px)] md:w-[calc(25%-12px)] lg:w-[calc(14.28%-14px)] group"
            >
              <div className="w-full">
                {/* Illustration Box */}
                <div className="w-full aspect-4/3 rounded-xl overflow-hidden mb-4 relative flex items-center justify-center border border-brand-border/40 shrink-0">
                  {world.graphic}
                </div>

                {/* Title */}
                <h3 className="text-sm font-black text-brand-text leading-tight group-hover:text-brand-purple transition-colors">
                  {world.title}
                </h3>

                {/* Subtitle tag description */}
                <p className="text-[11px] font-bold text-brand-muted mt-2 leading-relaxed">
                  <span
                    className="font-extrabold mr-1 inline-block"
                    style={{ color: world.themeColor }}
                  >
                    {world.subject}
                  </span>
                  {world.description}
                </p>
              </div>

              {/* Theme-Colored Circle Arrow Button */}
              <div className="pt-4 w-full">
                <Link
                  href={world.link}
                  className="flex size-7 items-center justify-center rounded-full text-white shadow-xs transition-all hover:scale-105 active:scale-95 cursor-pointer"
                  style={{ backgroundColor: world.themeColor }}
                >
                  <ArrowRight className="size-3.5" strokeWidth={2.5} />
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
