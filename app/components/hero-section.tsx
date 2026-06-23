import React from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { GithubIcon } from "@/components/icons";
import HeroVisual from "./hero-visual";

export default function HeroSection() {
  return (
    <section className="relative py-16 lg:py-24 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Messaging */}
          <div className="lg:col-span-6 flex flex-col items-start text-left space-y-6">
            <Badge className="bg-white border-brand-purple/20 text-brand-purple px-3.5 py-1 text-xs font-extrabold uppercase tracking-widest hover:bg-white shadow-sm">
              ★ Open Source Science Universe
            </Badge>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-brand-text leading-[1.1]">
              Physics <br />
              you can <span className="text-transparent bg-clip-text bg-linear-to-r from-brand-purple via-brand-pink to-brand-orange inline-block hover:scale-105 transition-transform duration-300">touch.</span>
            </h1>
            
            <p className="text-lg sm:text-xl text-brand-muted font-medium max-w-lg leading-relaxed">
              Explore interactive worlds, run experiments, and understand physics through beautiful simulations.
            </p>
            
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
              <Button size="lg" className="h-12 px-8 rounded-full bg-brand-purple text-white hover:bg-brand-purple/90 font-bold shadow-md shadow-brand-purple/20 transition-all hover:translate-y-[-2px] hover:shadow-lg active:translate-y-px cursor-pointer">
                Start Exploring
                <ArrowRight className="size-4 ml-2" />
              </Button>
              
              <Button variant="outline" size="lg" className="h-12 px-8 rounded-full border-brand-border bg-white text-brand-text hover:bg-white hover:text-brand-purple font-bold shadow-xs transition-all hover:translate-y-[-2px] cursor-pointer" asChild>
                <a href="https://github.com/playkashyap/PhyVerse" target="_blank" rel="noopener noreferrer">
                  <GithubIcon className="size-4 mr-2 text-brand-text fill-transparent group-hover:fill-brand-purple" />
                  View on GitHub
                </a>
              </Button>
            </div>

            {/* Avatar stack and social proof */}
            <div className="flex items-center gap-3 pt-4 border-t border-brand-border/60 w-full max-w-md">
              <div className="flex -space-x-2.5">
                {/* Avatar 1 */}
                <div className="size-9 rounded-full border-2 border-white bg-brand-blue flex items-center justify-center overflow-hidden shadow-xs shrink-0">
                  <svg viewBox="0 0 100 100" className="size-7 text-white fill-current mt-2">
                    <circle cx="50" cy="35" r="18" />
                    <path d="M50 60c-25 0-35 15-35 25v5h70v-5c0-10-10-25-35-25z" />
                  </svg>
                </div>
                {/* Avatar 2 */}
                <div className="size-9 rounded-full border-2 border-white bg-brand-orange flex items-center justify-center overflow-hidden shadow-xs shrink-0">
                  <svg viewBox="0 0 100 100" className="size-7 text-white fill-current mt-2">
                    <circle cx="50" cy="35" r="16" />
                    <path d="M50 58c-20 0-30 12-30 22v10h60V80c0-10-10-22-30-22z" fill="white" />
                    <path d="M25 35c0-5 10-10 25-10s25 5 25 10" stroke="white" strokeWidth="4" fill="none" />
                  </svg>
                </div>
                {/* Avatar 3 */}
                <div className="size-9 rounded-full border-2 border-white bg-brand-pink flex items-center justify-center overflow-hidden shadow-xs shrink-0">
                  <svg viewBox="0 0 100 100" className="size-7 text-white fill-current mt-2">
                    <circle cx="50" cy="35" r="17" />
                    <path d="M50 59c-22 0-32 14-32 23v8h64v-8c0-9-10-23-32-23z" />
                  </svg>
                </div>
              </div>
              <p className="text-xs font-bold text-brand-muted leading-tight">
                Join thousands of learners <br />
                exploring physics together <span className="text-brand-pink">💜</span>
              </p>
            </div>
          </div>

          {/* Right Column: 3D-style CSS/HTML Visual Illustration */}
          <div className="lg:col-span-6 flex justify-center">
            <HeroVisual />
          </div>

        </div>
      </div>
    </section>
  );
}
