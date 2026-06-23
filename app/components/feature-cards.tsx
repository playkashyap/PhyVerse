"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function FeatureCards() {
  const features = [
    {
      title: "Explore Worlds",
      description: "Discover beautiful physics worlds and interactive environments.",
      link: "/#explore",
      icon: (
        <svg className="h-16 w-auto text-brand-purple" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Support Stand */}
          <path d="M 50 78 L 50 88 M 35 88 L 65 88" stroke="var(--color-brand-purple)" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M 24 50 C 24 68 38 78 50 78 C 62 78 76 68 76 50" stroke="var(--color-brand-purple)" strokeWidth="4" strokeLinecap="round" fill="none" />
          {/* Globe Sphere */}
          <circle cx="50" cy="46" r="24" fill="var(--color-brand-blue)" stroke="var(--color-brand-text)" strokeWidth="3" />
          {/* Land Shapes */}
          <path d="M 38 40 Q 42 34 46 38 T 50 48 Q 42 54 36 46 Z" fill="var(--color-brand-green)" stroke="var(--color-brand-text)" strokeWidth="1.5" />
          <path d="M 54 38 Q 62 34 66 40 T 62 54 Q 54 50 54 38 Z" fill="var(--color-brand-green)" stroke="var(--color-brand-text)" strokeWidth="1.5" />
          <path d="M 44 58 Q 48 64 56 62 Q 52 56 44 58 Z" fill="var(--color-brand-green)" stroke="var(--color-brand-text)" strokeWidth="1.5" />
          {/* Grid curve lines */}
          <path d="M 26 46 A 24 10 0 0 0 74 46" fill="none" stroke="var(--color-brand-text)" strokeWidth="1" strokeDasharray="3 2" />
        </svg>
      )
    },
    {
      title: "Interactive Labs",
      description: "Run experiments, change variables, and see results in real time.",
      link: "/#labs",
      icon: (
        <svg className="h-16 w-auto" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Liquid */}
          <path d="M 36 54 L 64 54 L 76 80 C 78 84 75 88 70 88 L 30 88 C 25 88 22 84 24 80 Z" fill="var(--color-brand-pink)" opacity="0.8" />
          {/* Bubbles */}
          <circle cx="44" cy="66" r="3" fill="#FFFFFF" opacity="0.7" />
          <circle cx="56" cy="72" r="4.5" fill="#FFFFFF" opacity="0.6" />
          <circle cx="48" cy="78" r="3" fill="#FFFFFF" opacity="0.7" />
          <circle cx="52" cy="60" r="2" fill="#FFFFFF" opacity="0.8" />
          {/* Glass Flask Border */}
          <path d="M 44 24 L 56 24 M 46 24 L 46 42 L 24 80 C 21 85 25 90 30 90 L 70 90 C 75 90 79 85 76 80 L 54 42 L 54 24" stroke="var(--color-brand-text)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          {/* Glow rim */}
          <path d="M 33 84 L 67 84" stroke="var(--color-brand-blue)" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      )
    },
    {
      title: "Learn by Doing",
      description: "Understand concepts through exploration, not memorization.",
      link: "/#lessons",
      icon: (
        <svg className="h-16 w-auto" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Glow background */}
          <circle cx="50" cy="44" r="22" fill="var(--color-brand-yellow)" opacity="0.25" />
          {/* Rays */}
          <line x1="50" y1="12" x2="50" y2="18" stroke="var(--color-brand-yellow)" strokeWidth="3" strokeLinecap="round" />
          <line x1="22" y1="44" x2="16" y2="44" stroke="var(--color-brand-yellow)" strokeWidth="3" strokeLinecap="round" />
          <line x1="78" y1="44" x2="84" y2="44" stroke="var(--color-brand-yellow)" strokeWidth="3" strokeLinecap="round" />
          <line x1="30" y1="24" x2="25" y2="19" stroke="var(--color-brand-yellow)" strokeWidth="3" strokeLinecap="round" />
          <line x1="70" y1="24" x2="75" y2="19" stroke="var(--color-brand-yellow)" strokeWidth="3" strokeLinecap="round" />
          {/* Bulb Body */}
          <path d="M 34 44 C 34 32 40 24 50 24 C 60 24 66 32 66 44 C 66 52 60 58 58 64 L 42 64 C 40 58 34 52 34 44 Z" fill="var(--color-brand-yellow)" stroke="var(--color-brand-text)" strokeWidth="3" strokeLinejoin="round" />
          {/* Filament */}
          <path d="M 44 48 L 48 38 L 52 38 L 56 48" stroke="var(--color-brand-text)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          {/* Screw base */}
          <rect x="44" y="64" width="12" height="6" rx="2" fill="var(--color-brand-muted)" stroke="var(--color-brand-text)" strokeWidth="2.5" />
          <rect x="45" y="70" width="10" height="5" rx="1.5" fill="var(--color-brand-muted)" stroke="var(--color-brand-text)" strokeWidth="2" />
          <path d="M 48 75 C 48 77 52 77 52 75 Z" fill="var(--color-brand-text)" />
        </svg>
      )
    },
    {
      title: "Open Source",
      description: "Built with ❤️ by a global community of learners and developers.",
      link: "https://github.com/playkashyap/PhyVerse",
      icon: (
        <svg className="h-16 w-auto" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Outer loop */}
          <path d="M 38 32 C 26 38 18 51 18 66 C 18 83 32 97 50 97 C 68 97 82 83 82 66 C 82 51 74 38 62 32" stroke="var(--color-brand-green)" strokeWidth="10" strokeLinecap="round" fill="none" />
          {/* Top opening cut lines */}
          <line x1="50" y1="20" x2="50" y2="44" stroke="var(--color-brand-text)" strokeWidth="3.5" strokeLinecap="round" />
          {/* Inner core circle */}
          <circle cx="50" cy="62" r="14" fill="var(--color-brand-green)" stroke="var(--color-brand-text)" strokeWidth="3" />
          {/* Highlight glow */}
          <path d="M 32 62 A 18 18 0 0 1 68 62" stroke="var(--color-brand-green)" strokeWidth="2" fill="none" />
        </svg>
      )
    }
  ];

  return (
    <section className="py-12 bg-brand-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="bg-white border-2 border-brand-border rounded-[2rem] p-6 shadow-xs hover:shadow-md transition-all hover:-translate-y-1 relative flex flex-col justify-between items-start min-h-[220px] group"
            >
              {/* Graphic Icon Header */}
              <div className="mb-4">
                {feature.icon}
              </div>

              {/* Title & Description */}
              <div className="pr-10 mb-2">
                <h3 className="text-lg font-black text-brand-text group-hover:text-brand-purple transition-colors">
                  {feature.title}
                </h3>
                <p className="text-xs font-bold text-brand-muted leading-relaxed mt-1">
                  {feature.description}
                </p>
              </div>

              {/* Purple Circle Arrow Action Button */}
              {feature.link.startsWith("http") ? (
                <a
                  href={feature.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-6 right-6 flex size-8 items-center justify-center rounded-full bg-brand-purple text-white shadow-xs hover:scale-110 active:scale-95 transition-transform cursor-pointer"
                >
                  <ArrowRight className="size-4" />
                </a>
              ) : (
                <Link
                  href={feature.link}
                  className="absolute bottom-6 right-6 flex size-8 items-center justify-center rounded-full bg-brand-purple text-white shadow-xs hover:scale-110 active:scale-95 transition-transform cursor-pointer"
                >
                  <ArrowRight className="size-4" />
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
