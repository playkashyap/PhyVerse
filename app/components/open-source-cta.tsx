"use client";

import React from "react";
import { Heart, Users, Gift } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GithubIcon } from "@/components/icons";

export default function OpenSourceCTA() {
  return (
    <section id="community" className="py-16 bg-brand-background relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
        
        {/* Main CTA card wrapper */}
        <div className="bg-white border-2 border-brand-border rounded-[2.5rem] p-8 sm:p-12 shadow-xs relative overflow-hidden">
          
          {/* Subtle grid background watermark */}
          <div className="absolute inset-0 bg-brand-background opacity-25 pointer-events-none" style={{ backgroundImage: "radial-gradient(#64748B 1px, transparent 1px)", backgroundSize: "20px 20px" }} />

          {/* Two-Column Grid: Text & Columns on left, Mascot on right */}
          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center z-10">
            
            {/* Left Column (9 cols wide for text space) */}
            <div className="lg:col-span-8 text-left space-y-6">
              
              <div className="space-y-3">
                <h2 className="text-3xl sm:text-4xl font-black text-brand-text tracking-tight leading-tight max-w-lg">
                  Built for students, <br />
                  teachers, and <br />
                  curious builders.
                </h2>
                <p className="text-sm font-bold text-brand-muted max-w-md leading-relaxed">
                  Join our mission to make physics interactive and accessible for everyone.
                </p>
              </div>

              {/* Three Pillars Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
                
                {/* Pillar 1: Open Source */}
                <div className="space-y-2.5">
                  <div className="flex size-10 items-center justify-center rounded-xl bg-brand-purple/5 text-brand-purple border border-brand-purple/10 shadow-xs shrink-0">
                    <Heart className="size-5 fill-brand-purple/30" />
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-brand-text">100% Open Source</h4>
                    <p className="text-[10px] font-bold text-brand-muted mt-1 leading-relaxed">
                      Free forever under the MIT License.
                    </p>
                  </div>
                </div>

                {/* Pillar 2: Community Driven */}
                <div className="space-y-2.5">
                  <div className="flex size-10 items-center justify-center rounded-xl bg-brand-green/5 text-brand-green border border-brand-green/10 shadow-xs shrink-0">
                    <Users className="size-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-brand-text">Community Driven</h4>
                    <p className="text-[10px] font-bold text-brand-muted mt-1 leading-relaxed">
                      Built by learners, for learners.
                    </p>
                  </div>
                </div>

                {/* Pillar 3: Free for Everyone */}
                <div className="space-y-2.5">
                  <div className="flex size-10 items-center justify-center rounded-xl bg-brand-orange/5 text-brand-orange border border-brand-orange/10 shadow-xs shrink-0">
                    <Gift className="size-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-brand-text">Free for Everyone</h4>
                    <p className="text-[10px] font-bold text-brand-muted mt-1 leading-relaxed">
                      No paywalls. No subscriptions.
                    </p>
                  </div>
                </div>

              </div>

            </div>

            {/* Right Column: Mascot Robot Nex (4 cols wide) */}
            <div className="lg:col-span-4 flex justify-center items-center">
              <div className="relative w-40 h-40 flex items-center justify-center animate-float">
                
                {/* Robot Mascot Vector SVG */}
                <svg className="w-full h-full overflow-visible" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                  
                  {/* Floating shadow */}
                  <ellipse cx="60" cy="112" rx="20" ry="3" fill="var(--color-brand-text)" opacity="0.1" />

                  {/* Ears/Side Antennas */}
                  <rect x="22" y="44" width="6" height="12" rx="2" fill="var(--color-brand-border)" stroke="var(--color-brand-text)" strokeWidth="2.5" />
                  <rect x="92" y="44" width="6" height="12" rx="2" fill="var(--color-brand-border)" stroke="var(--color-brand-text)" strokeWidth="2.5" />

                  {/* Top Antenna */}
                  <line x1="60" y1="26" x2="60" y2="16" stroke="var(--color-brand-text)" strokeWidth="3" strokeLinecap="round" />
                  <circle cx="60" cy="14" r="4.5" fill="var(--color-brand-purple)" stroke="var(--color-brand-text)" strokeWidth="2" />

                  {/* Head Box */}
                  <rect x="26" y="26" width="68" height="48" rx="14" fill="#FFFFFF" stroke="var(--color-brand-text)" strokeWidth="3" />
                  
                  {/* Visor Screen */}
                  <rect x="34" y="34" width="52" height="32" rx="8" fill="var(--color-brand-text)" />

                  {/* Face Expression Panel (Happy Screen) */}
                  {/* Happy Curved Eyes */}
                  <path d="M 44 48 Q 48 42 52 48" stroke="var(--color-brand-blue)" strokeWidth="3" strokeLinecap="round" fill="none" />
                  <path d="M 68 48 Q 72 42 76 48" stroke="var(--color-brand-blue)" strokeWidth="3" strokeLinecap="round" fill="none" />
                  {/* Smile */}
                  <path d="M 56 56 Q 60 60 64 56" stroke="var(--color-brand-blue)" strokeWidth="2.5" strokeLinecap="round" fill="none" />

                  {/* Body Chest */}
                  <path d="M 42 74 L 78 74 L 72 96 L 48 96 Z" fill="#FFFFFF" stroke="var(--color-brand-text)" strokeWidth="3" strokeLinejoin="round" />
                  {/* Glowing Core on Chest */}
                  <circle cx="60" cy="84" r="5" fill="var(--color-brand-purple)" className="animate-pulse" />

                  {/* Arms */}
                  {/* Left Arm (Resting) */}
                  <path d="M 38 78 Q 30 82 34 88" stroke="var(--color-brand-text)" strokeWidth="3" strokeLinecap="round" fill="none" />
                  {/* Right Arm (Waving!) */}
                  <path d="M 80 78 C 88 74 96 64 96 56" stroke="var(--color-brand-text)" strokeWidth="3" strokeLinecap="round" fill="none" className="animate-[swing_2s_ease-in-out_infinite] origin-[80px_78px]" />
                  
                  {/* Sparkle Particles around Mascot */}
                  <path d="M 16 28 L 18 30 L 16 32 L 14 30 Z" fill="var(--color-brand-yellow)" />
                  <path d="M 104 22 L 105.5 24 L 104 26 L 102.5 24 Z" fill="var(--color-brand-pink)" />
                  <path d="M 106 82 L 107.5 84 L 106 86 L 104.5 84 Z" fill="var(--color-brand-blue)" />
                </svg>

              </div>
            </div>

          </div>

          {/* Centered bottom GitHub Star CTA Button */}
          <div className="flex justify-center pt-8 border-t border-brand-border/40 mt-8">
            <Button size="lg" className="h-11 px-8 rounded-full bg-brand-purple text-white hover:bg-brand-purple/90 font-bold shadow-md shadow-brand-purple/20 gap-2 hover:translate-y-[-2px] transition-all cursor-pointer" asChild>
              <a href="https://github.com/playkashyap/PhyVerse" target="_blank" rel="noopener noreferrer">
                <GithubIcon className="size-4 fill-white" />
                <span>Star on GitHub</span>
              </a>
            </Button>
          </div>

        </div>

      </div>
    </section>
  );
}
