"use client";

import React from "react";

export default function HeroVisual() {
  return (
    <div className="relative w-full max-w-[540px] aspect-4/3.5 select-none flex items-center justify-center">
      {/* Absolute background wrapper for grid lines and equations */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        {/* Math Grid lines */}
        <svg className="w-full h-full text-slate-300" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="whiteboard-grid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="currentColor" strokeWidth="0.75" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#whiteboard-grid)" />
        </svg>
      </div>

      {/* Main SVG Illustration */}
      <svg
        className="w-full h-full overflow-visible relative z-10"
        viewBox="0 0 600 520"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Radial gradients for 3D spheres */}
          <radialGradient id="planet-grad" cx="30%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FFE066" />
            <stop offset="60%" stopColor="#FACC15" />
            <stop offset="100%" stopColor="#D97706" />
          </radialGradient>
          <radialGradient id="ball-purple" cx="30%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#A5B4FC" />
            <stop offset="60%" stopColor="#6C63FF" />
            <stop offset="100%" stopColor="#4338CA" />
          </radialGradient>
          <radialGradient id="ball-orange" cx="30%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FED7AA" />
            <stop offset="60%" stopColor="#FB923C" />
            <stop offset="100%" stopColor="#C2410C" />
          </radialGradient>
          <radialGradient id="ball-blue" cx="30%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#BAE6FD" />
            <stop offset="60%" stopColor="#5CC8FF" />
            <stop offset="100%" stopColor="#0284C7" />
          </radialGradient>
          <radialGradient id="ball-pink" cx="30%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FBCFE8" />
            <stop offset="60%" stopColor="#EC4899" />
            <stop offset="100%" stopColor="#BE185D" />
          </radialGradient>
          <radialGradient id="ball-green" cx="30%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#BBF7D0" />
            <stop offset="60%" stopColor="#22C55E" />
            <stop offset="100%" stopColor="#15803D" />
          </radialGradient>
          
          {/* Linear gradients for ground layers */}
          <linearGradient id="grass-grad" x1="300" y1="280" x2="300" y2="400" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#86EFAC" />
            <stop offset="100%" stopColor="#4ADE80" />
          </linearGradient>
          <linearGradient id="dirt-grad" x1="300" y1="380" x2="300" y2="460" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#D9C3B0" />
            <stop offset="100%" stopColor="#A78BFA" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="cradle-shadow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1E293B" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#1E293B" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Faint physics formula overlays in the background */}
        <g opacity="0.45" className="font-mono font-bold select-none">
          <text x="310" y="60" fill="#64748B" fontSize="20" letterSpacing="1">v = u + at</text>
          <text x="490" y="100" fill="#64748B" fontSize="18" letterSpacing="1">E = mc²</text>
          
          {/* Coordinate system sketch */}
          <path d="M 400 120 L 440 120 M 400 120 L 400 80" stroke="#64748B" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M 440 120 L 434 116 M 440 120 L 434 124" stroke="#64748B" strokeWidth="1.5" />
          <path d="M 400 80 L 396 86 M 400 80 L 404 86" stroke="#64748B" strokeWidth="1.5" />
          <text x="444" y="123" fill="#64748B" fontSize="10">x</text>
          <text x="397" y="73" fill="#64748B" fontSize="10">y</text>
          
          {/* Angle sector */}
          <path d="M 400 120 A 15 15 0 0 1 412 108" fill="none" stroke="#64748B" strokeWidth="1" />
          <text x="415" y="113" fill="#64748B" fontSize="8">&theta;</text>
        </g>

        {/* 1. FLOATING PLANET (Top Right) */}
        <g className="animate-float">
          {/* Orbit Ring (Back half) */}
          <path
            d="M 410 135 C 380 135 375 110 415 95 C 455 80 520 80 520 100 C 520 115 500 125 460 132"
            stroke="#FDBA74"
            strokeWidth="8"
            strokeLinecap="round"
            opacity="0.8"
          />
          {/* Planet sphere */}
          <circle cx="450" cy="110" r="32" fill="url(#planet-grad)" filter="drop-shadow(0px 8px 16px rgba(217,119,6,0.15))" />
          {/* Orbit Ring (Front half) */}
          <path
            d="M 460 132 C 430 135 385 130 382 120 C 379 110 410 105 435 101"
            stroke="#FEF08A"
            strokeWidth="6"
            strokeLinecap="round"
          />
          {/* Planet glow highlight */}
          <circle cx="438" cy="98" r="8" fill="#FFFFFF" opacity="0.3" />
        </g>

        {/* 2. ISOMETRIC FLOATING ISLAND */}
        <g>
          {/* Island 3D tan soil depth */}
          <path
            d="M 120 360 C 90 380 100 410 150 430 C 220 460 380 460 450 430 C 500 410 510 380 480 360 L 480 395 C 480 425 450 445 400 455 C 340 468 260 468 200 455 C 150 445 120 425 120 395 Z"
            fill="url(#dirt-grad)"
          />
          {/* Organic grass green top layer */}
          <path
            d="M 120 360 C 90 330 130 300 200 290 C 270 280 370 280 440 300 C 510 320 510 350 480 370 C 450 390 390 410 300 415 C 210 410 150 390 120 360 Z"
            fill="url(#grass-grad)"
            stroke="#16A34A"
            strokeWidth="3.5"
          />
          {/* Soft island shadows on ground (visual effect) */}
          <ellipse cx="300" cy="460" rx="160" ry="12" fill="#1E293B" opacity="0.08" />
        </g>

        {/* 3. LOW-POLY TREES (Center-Right and Back-Right) */}
        <g>
          {/* Big Tree Back-Right */}
          {/* Trunk */}
          <path d="M 445 320 L 445 270 L 450 270 L 450 320 Z" fill="#78350F" />
          {/* Foliage (stacked green layers) */}
          <circle cx="448" cy="265" r="28" fill="#22C55E" />
          <circle cx="435" cy="245" r="20" fill="#4ADE80" />
          <circle cx="460" cy="245" r="18" fill="#86EFAC" />
          
          {/* Small Tree Middle-Right */}
          <path d="M 480 345 L 480 305 L 484 305 L 484 345 Z" fill="#78350F" />
          <circle cx="482" cy="300" r="18" fill="#16A34A" />
          <circle cx="474" cy="288" r="12" fill="#22C55E" />
          <circle cx="490" cy="288" r="11" fill="#4ADE80" />
        </g>

        {/* 4. NEWTON'S CRADLE (Center of Island) */}
        <g>
          {/* Cradle Shadow */}
          <ellipse cx="360" cy="335" rx="35" ry="5" fill="url(#cradle-shadow)" />

          {/* Metal Stand Frame (Isometric wireframe look) */}
          <path
            d="M 330 330 L 330 250 L 390 250 L 390 330"
            stroke="#94A3B8"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 320 320 L 320 240 L 380 240 L 380 320"
            stroke="#CBD5E1"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Connecting top bars */}
          <line x1="330" y1="250" x2="320" y2="240" stroke="#64748B" strokeWidth="3" />
          <line x1="390" y1="250" x2="380" y2="240" stroke="#64748B" strokeWidth="3" />

          {/* Hanging balls & lines */}
          {/* Ball 1: Swinging Left */}
          <g>
            {/* Animating path via CSS rotation or simple swing offset */}
            <g className="origin-[330px_245px] animate-swing">
              <line x1="330" y1="245" x2="330" y2="305" stroke="#94A3B8" strokeWidth="1.2" />
              <circle cx="330" cy="305" r="7.5" fill="url(#ball-orange)" stroke="#1E293B" strokeWidth="1.5" />
            </g>
          </g>

          {/* Ball 2: Static Middle-Left */}
          <line x1="345" y1="245" x2="345" y2="305" stroke="#94A3B8" strokeWidth="1.2" />
          <circle cx="345" cy="305" r="7.5" fill="url(#ball-blue)" stroke="#1E293B" strokeWidth="1.5" />

          {/* Ball 3: Static Middle-Right */}
          <line x1="360" y1="245" x2="360" y2="305" stroke="#94A3B8" strokeWidth="1.2" />
          <circle cx="360" cy="305" r="7.5" fill="url(#ball-green)" stroke="#1E293B" strokeWidth="1.5" />

          {/* Ball 4: Static Right */}
          <line x1="375" y1="245" x2="375" y2="305" stroke="#94A3B8" strokeWidth="1.2" />
          <circle cx="375" cy="305" r="7.5" fill="url(#ball-pink)" stroke="#1E293B" strokeWidth="1.5" />
        </g>

        {/* 5. SPRING MASS-DAMPER (Right Side of Island) */}
        <g>
          {/* Stand base */}
          <path d="M 480 370 L 515 352" stroke="#64748B" strokeWidth="4" strokeLinecap="round" />
          
          {/* Spring coil helper (wavy lines) */}
          <path
            d="M 498 361 L 490 357 L 504 351 L 490 345 L 504 339 L 490 333 L 504 327 L 497 322"
            fill="none"
            stroke="#94A3B8"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="animate-[pulse_1.5s_ease-in-out_infinite]"
          />

          {/* 3D Mass Cube on top of spring */}
          <g transform="translate(480, 280)" className="animate-[translateY_1.5s_ease-in-out_infinite]">
            {/* Front Left Face */}
            <path d="M 0 25 L 18 34 L 18 10 L 0 1 Z" fill="#FB923C" />
            {/* Front Right Face */}
            <path d="M 18 34 L 36 25 L 36 1 L 18 10 Z" fill="#EA580C" />
            {/* Top Face */}
            <path d="M 0 1 L 18 10 L 36 1 L 18 -8 Z" fill="#FDBA74" />
            {/* Label 'm' */}
            <text x="14" y="19" fill="#FFFFFF" fontSize="10" fontWeight="900" fontStyle="italic">m</text>
          </g>
        </g>

        {/* 6. PROJECTILE CANNON & ARC (Left Side of Island) */}
        <g>
          {/* Cannon base wheels */}
          <circle cx="195" cy="355" r="9" fill="#1E293B" stroke="#475569" strokeWidth="2" />
          <circle cx="220" cy="355" r="9" fill="#1E293B" stroke="#475569" strokeWidth="2" />
          {/* Carriage base */}
          <path d="M 185 348 C 185 342 195 338 210 338 C 225 338 230 342 230 348 Z" fill="#6C63FF" stroke="#1E293B" strokeWidth="2.5" />

          {/* Cannon Barrel (Rotated Up-Right) */}
          <g transform="rotate(-36 210 342)">
            <rect x="210" y="330" width="38" height="20" rx="3" fill="#312E81" stroke="#1E293B" strokeWidth="2.5" />
            <circle cx="248" cy="340" r="10" fill="#FACC15" />
            <rect x="210" y="334" width="8" height="12" fill="#EC4899" />
          </g>

          {/* Dotted Trajectory Arc */}
          <path
            d="M 238 322 Q 320 120 420 335"
            fill="none"
            stroke="#6C63FF"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeDasharray="8 6"
            opacity="0.8"
          />

          {/* Animated projectile bouncing ball along path */}
          <circle r="7.5" fill="#FACC15" stroke="#1E293B" strokeWidth="2.5" filter="drop-shadow(0px 4px 6px rgba(0,0,0,0.15))">
            <animateMotion
              path="M 238 322 Q 320 120 420 335"
              dur="3s"
              repeatCount="indefinite"
              calcMode="spline"
              keySplines="0.4 0 0.2 1"
            />
          </circle>

          {/* Small cloud near the trajectory apex */}
          <g transform="translate(290, 130)" opacity="0.9" className="animate-[float_6s_ease-in-out_infinite]">
            <path
              d="M 10 15 A 8 8 0 0 1 24 10 A 10 10 0 0 1 40 14 A 8 8 0 0 1 48 20 A 4 4 0 0 1 48 24 L 8 24 A 6 6 0 0 1 10 15 Z"
              fill="#FFFFFF"
              filter="drop-shadow(0px 3px 6px rgba(0,0,0,0.05))"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}
