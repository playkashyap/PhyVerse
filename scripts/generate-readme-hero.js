const fs = require('fs');
const path = require('path');

// Target directory and file paths
const targetDir = path.join(__dirname, '../public/readme');
const targetFile = path.join(targetDir, 'phyverse-hero.svg');

// Ensure directory exists
if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

// SVG Content definition using color tokens and SMIL animations
const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 850 360" width="100%" height="100%">
  <!-- Definitions for Gradients, Patterns, and Filters -->
  <defs>
    <!-- Background grid pattern representing a physics laboratory notebook -->
    <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
      <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#F1EFE9" stroke-width="1.5" />
      <path d="M 120 0 L 0 0 0 120" fill="none" stroke="#E7E5DF" stroke-width="1.5" />
    </pattern>

    <!-- Linear Gradient for Card Surface -->
    <linearGradient id="cardGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFFFFF" />
      <stop offset="100%" stop-color="#FAF9F5" />
    </linearGradient>

    <!-- Soft drop-shadow filter for modern premium look -->
    <filter id="shadow" x="-10%" y="-10%" width="120%" height="125%">
      <feDropShadow dx="0" dy="8" stdDeviation="12" flood-color="#1E293B" flood-opacity="0.06" />
      <feDropShadow dx="0" dy="2" stdDeviation="4" flood-color="#1E293B" flood-opacity="0.04" />
    </filter>
  </defs>

  <!-- Background Layer -->
  <rect width="850" height="360" rx="20" fill="#FAF8F2" />
  <rect width="850" height="360" rx="20" fill="url(#grid)" />

  <!-- Left Side: Branding & Identity -->
  <g transform="translate(50, 0)">
    <!-- Pill Badge: Open-Source Physics Universe -->
    <g transform="translate(0, 55)">
      <rect width="210" height="26" rx="13" fill="#FFFFFF" stroke="#6C63FF" stroke-width="1.5" />
      <circle cx="16" cy="13" r="4" fill="#22C55E" />
      <text x="28" y="17" font-family="system-ui, -apple-system, sans-serif" font-size="10.5" font-weight="700" fill="#1E293B" letter-spacing="1">OPEN-SOURCE PHYSICS</text>
    </g>

    <!-- Project Title -->
    <text x="0" y="132" font-family="system-ui, -apple-system, sans-serif" font-size="56" font-weight="900" fill="#1E293B" letter-spacing="-1.5">PhyVerse</text>

    <!-- Tagline -->
    <text x="0" y="172" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="700" fill="#6C63FF">Physics you can touch.</text>

    <!-- Description -->
    <text x="0" y="208" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="500" fill="#64748B" width="300">
      <tspan x="0" dy="0">An interactive science universe of playful</tspan>
      <tspan x="0" dy="20">discovery, simulations, and visual experiments.</tspan>
    </text>

    <!-- Science Palette Indicator (Visual Dots) -->
    <g transform="translate(0, 262)">
      <circle cx="10" cy="10" r="8" fill="#6C63FF" />
      <circle cx="34" cy="10" r="8" fill="#5CC8FF" />
      <circle cx="58" cy="10" r="8" fill="#22C55E" />
      <circle cx="82" cy="10" r="8" fill="#FB923C" />
      <circle cx="106" cy="10" r="8" fill="#FACC15" />
      <circle cx="130" cy="10" r="8" fill="#EC4899" />
      <text x="152" y="14" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" fill="#64748B">Active Lab Channels</text>
    </g>
  </g>

  <!-- Nex Mascot (Floating Geometric Robot Buddy) -->
  <g transform="translate(325, 120)">
    <!-- Floating animation for Nex -->
    <animateTransform attributeName="transform" type="translate" values="325 115; 325 127; 325 115" dur="4s" repeatCount="indefinite" calcMode="spline" keyTimes="0; 0.5; 1" keySplines="0.45 0 0.55 1; 0.45 0 0.55 1" />
    
    <!-- Mascot Hover Shadow -->
    <ellipse cx="20" cy="72" rx="14" ry="3.5" fill="#1E293B" opacity="0.12">
      <animate attributeName="rx" values="10; 16; 10" dur="4s" repeatCount="indefinite" calcMode="spline" keyTimes="0; 0.5; 1" keySplines="0.45 0 0.55 1; 0.45 0 0.55 1" />
      <animate attributeName="opacity" values="0.06; 0.16; 0.06" dur="4s" repeatCount="indefinite" calcMode="spline" keyTimes="0; 0.5; 1" keySplines="0.45 0 0.55 1; 0.45 0 0.55 1" />
    </ellipse>

    <!-- Mascot Hands -->
    <!-- Left Hand -->
    <circle cx="-6" cy="24" r="3.5" fill="#6C63FF" stroke="#1E293B" stroke-width="1.5">
      <animateTransform attributeName="transform" type="translate" values="0 0; -2 -3; 0 0" dur="4s" repeatCount="indefinite" calcMode="spline" keyTimes="0; 0.5; 1" keySplines="0.45 0 0.55 1; 0.45 0 0.55 1" />
    </circle>
    <!-- Right Hand -->
    <circle cx="46" cy="24" r="3.5" fill="#6C63FF" stroke="#1E293B" stroke-width="1.5">
      <animateTransform attributeName="transform" type="translate" values="0 0; 2 -3; 0 0" dur="4s" repeatCount="indefinite" calcMode="spline" keyTimes="0; 0.5; 1" keySplines="0.45 0 0.55 1; 0.45 0 0.55 1" />
    </circle>

    <!-- Body/Head Block -->
    <rect x="0" y="0" width="40" height="40" rx="13" fill="#FFFFFF" stroke="#6C63FF" stroke-width="3" />
    <!-- Visor -->
    <rect x="5" y="10" width="30" height="15" rx="7.5" fill="#1E293B" />
    <!-- Eyes -->
    <ellipse cx="14" cy="17.5" rx="3" ry="3" fill="#5CC8FF">
      <!-- Eye Blink animation -->
      <animate attributeName="ry" values="3; 3; 0.3; 3; 3" dur="5s" repeatCount="indefinite" keyTimes="0; 0.88; 0.9; 0.92; 1" />
    </ellipse>
    <ellipse cx="26" cy="17.5" rx="3" ry="3" fill="#5CC8FF">
      <!-- Eye Blink animation -->
      <animate attributeName="ry" values="3; 3; 0.3; 3; 3" dur="5s" repeatCount="indefinite" keyTimes="0; 0.88; 0.9; 0.92; 1" />
    </ellipse>

    <!-- Antenna -->
    <line x1="20" y1="0" x2="20" y2="-10" stroke="#6C63FF" stroke-width="3" stroke-linecap="round" />
    <circle cx="20" cy="-12" r="4.5" fill="#EC4899">
      <animate attributeName="r" values="4.5; 5.8; 4.5" dur="2s" repeatCount="indefinite" />
    </circle>
  </g>

  <!-- Right Side: Interactive Science Museum Canvas -->
  <g transform="translate(420, 40)" filter="url(#shadow)">
    <!-- Canvas Frame -->
    <rect width="380" height="280" rx="18" fill="url(#cardGrad)" stroke="#E2E8F0" stroke-width="1.5" />
    <!-- Subtle Inner Science Grid -->
    <rect width="380" height="280" rx="18" fill="url(#grid)" opacity="0.6" />

    <!-- 1. PENDULUM LAB (Top Left) -->
    <g transform="translate(70, 0)">
      <!-- Support ceiling -->
      <line x1="-30" y1="30" x2="30" y2="30" stroke="#1E293B" stroke-width="3" stroke-linecap="round" />
      
      <!-- Swing Path Trace -->
      <path d="M -30,105 A 75,75 0 0 0 30,105" fill="none" stroke="#64748B" stroke-width="1" stroke-dasharray="2 3" opacity="0.5" />

      <!-- Swing Group (Pivot is at 0, 30) -->
      <g transform="translate(0, 30)">
        <g>
          <animateTransform attributeName="transform" type="rotate" values="-26; 26; -26" dur="3s" repeatCount="indefinite" calcMode="spline" keyTimes="0; 0.5; 1" keySplines="0.4 0 0.6 1; 0.4 0 0.6 1" />
          
          <!-- Pendulum Rod -->
          <line x1="0" y1="0" x2="0" y2="75" stroke="#64748B" stroke-width="2.5" stroke-linecap="round" />
          
          <!-- Tension Force Vector (Pointing up the rod) -->
          <path d="M 0,35 L 0,15 M -4,22 L 0,15 L 4,22" fill="none" stroke="#5CC8FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity="0.8">
            <animate attributeName="opacity" values="0.4; 0.9; 0.4" dur="1.5s" repeatCount="indefinite" />
          </path>
          <text x="8" y="24" font-family="system-ui, -apple-system, sans-serif" font-size="9" font-weight="700" fill="#5CC8FF">T</text>

          <!-- Pendulum Bob -->
          <circle cx="0" cy="75" r="13" fill="#EC4899" stroke="#1E293B" stroke-width="2" />
          <!-- Bob Specular Highlight -->
          <circle cx="-4" cy="71" r="3.5" fill="#FFFFFF" opacity="0.5" />
        </g>
      </g>
      
      <!-- Pivot Bolt -->
      <circle cx="0" cy="30" r="5" fill="#1E293B" />
      <circle cx="0" cy="30" r="2" fill="#FFFFFF" />
      <text x="-25" y="20" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="700" fill="#64748B" letter-spacing="0.5">PENDULUM</text>
    </g>

    <!-- 2. GRAVITY ORBIT GARDEN (Top Right) -->
    <g transform="translate(285, 65)">
      <text x="-40" y="-35" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="700" fill="#64748B" letter-spacing="0.5">GRAVITY GARDEN</text>
      
      <!-- Orbit Path -->
      <ellipse cx="0" cy="0" rx="55" ry="18" fill="none" stroke="#E2E8F0" stroke-width="1.5" stroke-dasharray="3 3" />
      
      <!-- Gravitational Force Vectors -->
      <path d="M -30,0 L -15,0 M -20,-3 L -15,0 L -20,3" fill="none" stroke="#22C55E" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.7">
        <animate attributeName="opacity" values="0.3; 0.9; 0.3" dur="2s" repeatCount="indefinite" />
      </path>

      <!-- Central Planet -->
      <g>
        <!-- Floating central planet -->
        <animateTransform attributeName="transform" type="translate" values="0 -2; 0 2; 0 -2" dur="5s" repeatCount="indefinite" calcMode="spline" keyTimes="0; 0.5; 1" keySplines="0.45 0 0.55 1; 0.45 0 0.55 1" />
        
        <!-- Back ring -->
        <path d="M -24,4 A 26,7 0 0 1 20,-6" fill="none" stroke="#FACC15" stroke-width="4.5" stroke-linecap="round" opacity="0.8" />
        
        <!-- Planet Body -->
        <circle cx="0" cy="0" r="15" fill="#FB923C" stroke="#1E293B" stroke-width="2" />
        <circle cx="-5" cy="-5" r="4.5" fill="#FFFFFF" opacity="0.3" />
        
        <!-- Front ring -->
        <path d="M -22,-4 A 26,7 0 0 0 22,4" fill="none" stroke="#FACC15" stroke-width="4.5" stroke-linecap="round" />
      </g>

      <!-- Orbiting Satellite -->
      <g>
        <!-- Motion along the ellipse orbit -->
        <animateMotion path="M -55,0 A 55,18 0 1 0 55,0 A 55,18 0 1 0 -55,0" dur="7s" repeatCount="indefinite" />
        
        <circle cx="0" cy="0" r="5" fill="#5CC8FF" stroke="#1E293B" stroke-width="1.5" />
        <circle cx="-1.5" cy="-1.5" r="1.2" fill="#FFFFFF" opacity="0.6" />
      </g>
    </g>

    <!-- 3. ACCELERATION & SPRING LAB (Bottom Left) -->
    <g transform="translate(70, 160)">
      <text x="-40" y="-10" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="700" fill="#64748B" letter-spacing="0.5">SPRING OSCILLATOR</text>
      
      <!-- Spring base ceiling -->
      <line x1="-30" y1="10" x2="30" y2="10" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round" />
      
      <!-- Scaling Group for Spring (Starts at y=10) -->
      <g transform="translate(0, 10)">
        <g>
          <animateTransform attributeName="transform" type="scale" values="1 0.75; 1 1.25; 1 0.75" dur="2s" repeatCount="indefinite" transform-origin="0 0" calcMode="spline" keyTimes="0; 0.5; 1" keySplines="0.4 0 0.6 1; 0.4 0 0.6 1" />
          
          <!-- Zigzag Spring path -->
          <path d="M 0,0 L -7,8 L 7,16 L -7,24 L 7,32 L -7,40 L 7,48 L -7,56 L 0,64" fill="none" stroke="#5CC8FF" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
        </g>
      </g>

      <!-- Weight Block (Translates to match the bottom of the spring: Y offset = 10 + 64 * scale) -->
      <!-- At scale 0.75: Y offset = 10 + 48 = 58 -->
      <!-- At scale 1.25: Y offset = 10 + 80 = 90 -->
      <g>
        <animateTransform attributeName="transform" type="translate" values="0 58; 0 90; 0 58" dur="2s" repeatCount="indefinite" calcMode="spline" keyTimes="0; 0.5; 1" keySplines="0.4 0 0.6 1; 0.4 0 0.6 1" />
        
        <!-- Hook -->
        <path d="M 0,-6 L 0,0" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round" />
        
        <!-- Block -->
        <rect x="-14" y="0" width="28" height="18" rx="4" fill="#6C63FF" stroke="#1E293B" stroke-width="2" />
        <rect x="-10" y="3" width="20" height="3" fill="#FFFFFF" opacity="0.35" rx="1.5" />
        
        <!-- Hook Force Vector (Restoring Force F_s) -->
        <!-- Placed to the side, pointing up when stretched (y=90) and down when compressed (y=58) -->
        <g transform="translate(24, 9)">
          <!-- We rotate/scale the vector arrow based on the spring's cycle -->
          <animateTransform attributeName="transform" type="scale" values="1 -0.9; 1 0.9; 1 -0.9" dur="2s" repeatCount="indefinite" calcMode="spline" keyTimes="0; 0.5; 1" keySplines="0.4 0 0.6 1; 0.4 0 0.6 1" transform-origin="0 0" />
          
          <line x1="0" y1="0" x2="0" y2="-16" stroke="#FB923C" stroke-width="2" stroke-linecap="round" />
          <path d="M -3,-11 L 0,-16 L 3,-11" fill="none" stroke="#FB923C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
          <text x="6" y="-8" font-family="system-ui, -apple-system, sans-serif" font-size="8.5" font-weight="700" fill="#FB923C">Fs</text>
        </g>
      </g>
    </g>

    <!-- 4. PROJECTILE MOTION & BOUNCING BALL (Bottom Right) -->
    <g transform="translate(200, 160)">
      <text x="5" y="-10" font-family="system-ui, -apple-system, sans-serif" font-size="9.5" font-weight="700" fill="#64748B" letter-spacing="0.5">PROJECTILE &amp; KINETICS</text>
      
      <!-- Ground line -->
      <line x1="0" y1="95" x2="165" y2="95" stroke="#1E293B" stroke-width="2.5" stroke-linecap="round" />

      <!-- Projectile Arc (Parabola) -->
      <path d="M 10,95 Q 52,15 95,95" fill="none" stroke="#6C63FF" stroke-width="1.5" stroke-dasharray="3 3.5" opacity="0.6" />
      
      <!-- Hoop Target -->
      <g transform="translate(95, 95)">
        <polygon points="-8,0 8,0 12,-12 -12,-12" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.5" />
        <path d="M -12,-12 L 12,-12" stroke="#22C55E" stroke-width="2.5" stroke-linecap="round" />
        <circle cx="0" cy="-6" r="3" fill="#22C55E" opacity="0.7" />
      </g>

      <!-- Projectile Ball -->
      <g>
        <!-- Motion along the parabola path with auto rotation for the velocity arrow -->
        <animateMotion path="M 10,95 Q 52,15 95,95" dur="3.5s" repeatCount="indefinite" rotate="auto" />
        
        <circle cx="0" cy="0" r="6" fill="#FACC15" stroke="#1E293B" stroke-width="1.5" />
        <circle cx="-1.8" cy="-1.8" r="1.5" fill="#FFFFFF" opacity="0.5" />
        
        <!-- Velocity Vector Arrow (Tangential) -->
        <path d="M 6,0 L 18,0 M 13,-3 L 18,0 L 13,3" fill="none" stroke="#22C55E" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" />
        <text x="12" y="-5" font-family="system-ui, -apple-system, sans-serif" font-size="8" font-weight="700" fill="#22C55E" transform="rotate(0)">v</text>
      </g>

      <!-- Bouncing Ball (On the Right) -->
      <g transform="translate(135, 0)">
        <!-- Shadow scale linked to bounce height -->
        <ellipse cx="0" cy="96" rx="8" ry="1.8" fill="#1E293B" opacity="0.2">
          <animate attributeName="rx" values="3; 9; 3" dur="2.2s" repeatCount="indefinite" calcMode="spline" keyTimes="0; 0.45; 0.5; 0.55; 1" keySplines="0.33 0 0.67 1; 0.33 0 0.67 1; 0.33 0 0.67 1; 0.33 0 0.67 1" />
          <animate attributeName="opacity" values="0.04; 0.28; 0.04" dur="2.2s" repeatCount="indefinite" calcMode="spline" keyTimes="0; 0.45; 0.5; 0.55; 1" keySplines="0.33 0 0.67 1; 0.33 0 0.67 1; 0.33 0 0.67 1; 0.33 0 0.67 1" />
        </ellipse>

        <!-- Bouncing Circle/Ellipse (Squashes on contact at y=95) -->
        <!-- Y position oscillates: max height y=15, floor y=87 (height 8) -->
        <ellipse cx="0" cy="15" rx="8.5" ry="8.5" fill="#FB923C" stroke="#1E293B" stroke-width="2">
          <animate attributeName="cy" values="15; 86.5; 86.5; 86.5; 15" dur="2.2s" repeatCount="indefinite" calcMode="spline" keyTimes="0; 0.45; 0.5; 0.55; 1" keySplines="0.33 0 0.66 0.33; 0.33 0.66 0.66 1; 0.33 0.33 0.66 1; 0.33 1 0.67 1" />
          <animate attributeName="rx" values="8.5; 8.5; 11; 8.5; 8.5" dur="2.2s" repeatCount="indefinite" calcMode="spline" keyTimes="0; 0.45; 0.5; 0.55; 1" keySplines="0.33 0 0.66 0.33; 0.33 0.66 0.66 1; 0.33 0.33 0.66 1; 0.33 1 0.67 1" />
          <animate attributeName="ry" values="8.5; 8.5; 6; 8.5; 8.5" dur="2.2s" repeatCount="indefinite" calcMode="spline" keyTimes="0; 0.45; 0.5; 0.55; 1" keySplines="0.33 0 0.66 0.33; 0.33 0.66 0.66 1; 0.33 0.33 0.66 1; 0.33 1 0.67 1" />
        </ellipse>
        <!-- Highlight -->
        <circle cx="-2.5" cy="11.5" r="2" fill="#FFFFFF" opacity="0.45">
          <!-- Move highlight with the ball's Y-coordinate plus static offset -->
          <animate attributeName="cy" values="11.5; 83; 83; 83; 11.5" dur="2.2s" repeatCount="indefinite" calcMode="spline" keyTimes="0; 0.45; 0.5; 0.55; 1" keySplines="0.33 0 0.66 0.33; 0.33 0.66 0.66 1; 0.33 0.33 0.66 1; 0.33 1 0.67 1" />
        </circle>
      </g>
    </g>
  </g>
</svg>`;

// Write content to target file
fs.writeFileSync(targetFile, svgContent, 'utf8');

console.log(`Successfully generated README hero visual at: ${targetFile}`);

