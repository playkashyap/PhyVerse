"use client";

import React from "react";
import dynamic from "next/dynamic";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GithubIcon } from "@/components/icons";

const HeroVisual = dynamic(() => import("./hero-visual"), {
  ssr: false,
  loading: () => (
    <div className="relative w-full h-[420px] sm:h-[480px] lg:h-[520px] flex items-center justify-center">
      <div className="w-16 h-16 rounded-full border-4 border-brand-purple/20 border-t-brand-purple animate-spin" />
    </div>
  ),
});

export default function HeroSection() {
  return (
    <section className="relative py-12 lg:py-20 overflow-hidden">
      {/* Background Grain Texture */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-multiply"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Warm Ambient Glow */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[radial-gradient(ellipse_at_top_right,rgba(251,146,60,0.06),transparent_60%)] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-[radial-gradient(ellipse_at_bottom_left,rgba(108,99,255,0.04),transparent_60%)] pointer-events-none" />

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-4 items-center">
          {/* Left Column: Messaging */}
          <div className="md:col-span-5 flex flex-col items-start text-left space-y-6">
            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-black tracking-tight text-[#0B1329] leading-[1.08]">
              Physics{" "}
              <br />
              you can{" "}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-brand-purple via-brand-pink to-brand-orange inline-block hover:scale-105 transition-transform duration-300 cursor-default">
                touch.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-500 font-medium max-w-md leading-relaxed">
              Explore interactive worlds, run experiments,
              and understand physics through beautiful simulations.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto">
              <Button
                size="lg"
                className="h-12 px-8 rounded-full bg-brand-purple text-white hover:bg-brand-purple/90 font-bold shadow-md shadow-brand-purple/20 transition-all hover:translate-y-[-2px] hover:shadow-lg active:translate-y-px cursor-pointer"
              >
                Start Exploring
                <ArrowRight className="size-4 ml-2" />
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="h-12 px-8 rounded-full border-slate-200 bg-white text-[#0B1329] hover:bg-slate-50 hover:text-brand-purple font-bold shadow-xs transition-all hover:translate-y-[-2px] cursor-pointer"
                asChild
              >
                <a
                  href="https://github.com/playkashyap/PhyVerse"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GithubIcon className="size-4 mr-2" />
                  View on GitHub
                </a>
              </Button>
            </div>

            {/* Avatar stack and social proof */}
            <div className="flex items-center gap-3 pt-4 border-t border-slate-200/60 w-full max-w-md">
              <div className="flex -space-x-2.5">
                {/* Avatar 1 */}
                <div className="size-9 rounded-full border-2 border-white bg-brand-blue flex items-center justify-center overflow-hidden shadow-xs shrink-0">
                  <svg
                    viewBox="0 0 100 100"
                    className="size-7 text-white fill-current mt-2"
                  >
                    <circle cx="50" cy="35" r="18" />
                    <path d="M50 60c-25 0-35 15-35 25v5h70v-5c0-10-10-25-35-25z" />
                  </svg>
                </div>
                {/* Avatar 2 */}
                <div className="size-9 rounded-full border-2 border-white bg-brand-orange flex items-center justify-center overflow-hidden shadow-xs shrink-0">
                  <svg
                    viewBox="0 0 100 100"
                    className="size-7 text-white fill-current mt-2"
                  >
                    <circle cx="50" cy="35" r="16" />
                    <path
                      d="M50 58c-20 0-30 12-30 22v10h60V80c0-10-10-22-30-22z"
                      fill="white"
                    />
                    <path
                      d="M25 35c0-5 10-10 25-10s25 5 25 10"
                      stroke="white"
                      strokeWidth="4"
                      fill="none"
                    />
                  </svg>
                </div>
                {/* Avatar 3 */}
                <div className="size-9 rounded-full border-2 border-white bg-brand-pink flex items-center justify-center overflow-hidden shadow-xs shrink-0">
                  <svg
                    viewBox="0 0 100 100"
                    className="size-7 text-white fill-current mt-2"
                  >
                    <circle cx="50" cy="35" r="17" />
                    <path d="M50 59c-22 0-32 14-32 23v8h64v-8c0-9-10-23-32-23z" />
                  </svg>
                </div>
              </div>
              <p className="text-xs font-bold text-slate-400 leading-tight">
                Join thousands of learners <br />
                exploring physics together{" "}
                <span className="text-brand-pink">💜</span>
              </p>
            </div>
          </div>

          {/* Right Column: 3D Scene */}
          <div className="md:col-span-7 flex justify-center md:justify-end">
            <HeroVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
