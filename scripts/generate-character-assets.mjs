import fs from 'fs';
import path from 'path';

const charactersDir = path.resolve('public', 'characters');

const characters = [
  {
    id: 'naruto',
    name: 'Naruto Uzumaki',
    accent: '#f97316',
    glow: 'rgba(249, 115, 22, 0.4)',
    characterSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800" width="100%" height="100%">
  <defs>
    <radialGradient id="nChakraGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.9" />
      <stop offset="40%" stop-color="#0284c7" stop-opacity="0.6" />
      <stop offset="80%" stop-color="#f97316" stop-opacity="0.3" />
      <stop offset="100%" stop-color="#f97316" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="nAura" cx="50%" cy="40%" r="55%">
      <stop offset="0%" stop-color="#fb923c" stop-opacity="0.55" />
      <stop offset="60%" stop-color="#ea580c" stop-opacity="0.25" />
      <stop offset="100%" stop-color="#000000" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="nHair" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fef08a" />
      <stop offset="45%" stop-color="#eab308" />
      <stop offset="100%" stop-color="#ca8a04" />
    </linearGradient>
    <linearGradient id="nSkin" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#fed7aa" />
      <stop offset="100%" stop-color="#fdba74" />
    </linearGradient>
    <linearGradient id="nJacket" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fb923c" />
      <stop offset="60%" stop-color="#ea580c" />
      <stop offset="100%" stop-color="#c2410c" />
    </linearGradient>
    <linearGradient id="nTrim" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#1e293b" />
      <stop offset="100%" stop-color="#0f172a" />
    </linearGradient>
    <linearGradient id="nMetal" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#cbd5e1" />
      <stop offset="50%" stop-color="#94a3b8" />
      <stop offset="100%" stop-color="#475569" />
    </linearGradient>
    <filter id="nRasenganBlur" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="8" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  </defs>

  <!-- Ambient Chakra Aura -->
  <circle cx="300" cy="380" r="280" fill="url(#nAura)" />

  <!-- Flowing Ninja Cape / Silhouette Backing -->
  <path d="M120 780 C110 520 180 430 220 400 C380 400 450 490 480 780 Z" fill="#0f172a" opacity="0.85" />

  <!-- Classic Orange & Blue Jumpsuit Torso -->
  <path d="M180 450 C210 430 270 425 300 425 C330 425 390 430 420 450 L445 780 L155 780 Z" fill="url(#nJacket)" />
  <!-- Dark Navy Blue Shoulder Padding & Torso Trim -->
  <path d="M180 450 C210 430 260 425 300 425 C340 425 390 430 420 450 L425 560 C385 540 330 535 300 535 C270 535 215 540 175 560 Z" fill="url(#nTrim)" />
  <!-- High Collar -->
  <path d="M210 390 L200 440 C240 470 360 470 400 440 L390 390 C360 410 240 410 210 390 Z" fill="#ffffff" stroke="#e2e8f0" stroke-width="3" />

  <!-- Neck & Face -->
  <path d="M255 370 L255 425 C285 440 315 440 345 425 L345 370 Z" fill="url(#nSkin)" />
  <!-- Face Shape -->
  <path d="M225 240 C225 350 260 380 300 380 C340 380 375 350 375 240 C375 220 365 200 300 200 C235 200 225 220 225 240 Z" fill="url(#nSkin)" />

  <!-- Whisker Marks on Cheeks -->
  <!-- Left Cheek -->
  <path d="M238 295 Q255 293 268 296" stroke="#9a3412" stroke-width="3.5" stroke-linecap="round" />
  <path d="M235 306 Q255 305 270 308" stroke="#9a3412" stroke-width="3.5" stroke-linecap="round" />
  <path d="M240 317 Q256 317 268 320" stroke="#9a3412" stroke-width="3.5" stroke-linecap="round" />
  <!-- Right Cheek -->
  <path d="M362 295 Q345 293 332 296" stroke="#9a3412" stroke-width="3.5" stroke-linecap="round" />
  <path d="M365 306 Q345 305 330 308" stroke="#9a3412" stroke-width="3.5" stroke-linecap="round" />
  <path d="M360 317 Q344 317 332 320" stroke="#9a3412" stroke-width="3.5" stroke-linecap="round" />

  <!-- Determined Blue Eyes & Brow -->
  <!-- Left Brow & Eye -->
  <path d="M245 258 L278 266" stroke="#ca8a04" stroke-width="4.5" stroke-linecap="round" />
  <ellipse cx="265" cy="274" rx="14" ry="9" fill="#ffffff" />
  <circle cx="267" cy="274" r="6.5" fill="#0284c7" />
  <circle cx="267" cy="274" r="3" fill="#0f172a" />
  <circle cx="269" cy="272" r="1.5" fill="#ffffff" />
  <!-- Right Brow & Eye -->
  <path d="M355 258 L322 266" stroke="#ca8a04" stroke-width="4.5" stroke-linecap="round" />
  <ellipse cx="335" cy="274" rx="14" ry="9" fill="#ffffff" />
  <circle cx="333" cy="274" r="6.5" fill="#0284c7" />
  <circle cx="333" cy="274" r="3" fill="#0f172a" />
  <circle cx="335" cy="272" r="1.5" fill="#ffffff" />

  <!-- Confident Smile & Nose -->
  <path d="M300 286 L298 296 L304 296" stroke="#c2410c" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none" />
  <path d="M275 335 Q300 350 325 335" stroke="#9a3412" stroke-width="3.5" stroke-linecap="round" fill="none" />
  <path d="M280 336 Q300 346 320 336" stroke="#ffffff" stroke-width="2" fill="none" />

  <!-- Konoha Headband Base Band -->
  <path d="M220 205 C250 195 350 195 380 205 L382 238 C350 228 250 228 218 238 Z" fill="#0f172a" />
  <!-- Silver Metal Plate -->
  <rect x="250" y="202" width="100" height="34" rx="4" fill="url(#nMetal)" stroke="#334155" stroke-width="2" />
  <!-- Plate Rivets -->
  <circle cx="256" cy="209" r="2.5" fill="#1e293b" />
  <circle cx="256" cy="229" r="2.5" fill="#1e293b" />
  <circle cx="344" cy="209" r="2.5" fill="#1e293b" />
  <circle cx="344" cy="229" r="2.5" fill="#1e293b" />
  <!-- Engraved Leaf Village Spiral Emblem -->
  <path d="M300 219 C294 216 290 221 294 225 C298 230 307 228 308 219 C310 209 297 206 289 212 C281 218 283 232 294 237 C307 243 322 225 316 211 C311 197 291 197 282 206 L273 197" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none" />

  <!-- Spiky Golden Blond Hair -->
  <!-- Top Spikes -->
  <path d="M215 210 L180 165 L225 175 L200 115 L255 145 L260 75 L295 125 L320 65 L335 125 L375 80 L370 145 L420 120 L395 175 L445 170 L400 215 L390 195 C330 185 270 185 215 210 Z" fill="url(#nHair)" stroke="#a16207" stroke-width="2.5" />
  <!-- Foreground Hair Tufts falling on forehead and temples -->
  <path d="M220 215 L235 245 L245 220 Z" fill="url(#nHair)" />
  <path d="M380 215 L365 245 L355 220 Z" fill="url(#nHair)" />

  <!-- Glowing Rasengan Sphere in Hand -->
  <g filter="url(#nRasenganBlur)">
    <!-- Swirling Cyan Glow Layers -->
    <circle cx="440" cy="540" r="75" fill="url(#nChakraGlow)" />
    <circle cx="440" cy="540" r="45" fill="#38bdf8" opacity="0.6" />
    <circle cx="440" cy="540" r="25" fill="#ffffff" opacity="0.9" />
    <!-- Chakra Swirl Arcs -->
    <path d="M400 540 A40 40 0 1 1 480 540 A30 30 0 1 0 440 570" stroke="#bae6fd" stroke-width="3" fill="none" stroke-linecap="round" />
    <path d="M440 495 A45 45 0 1 1 440 585 A35 35 0 1 0 475 540" stroke="#7dd3fc" stroke-width="3" fill="none" stroke-linecap="round" />
    <path d="M410 520 A40 40 0 0 1 470 560" stroke="#ffffff" stroke-width="4" fill="none" stroke-linecap="round" />
  </g>

  <!-- Glowing Embers & Chakra Particles -->
  <circle cx="160" cy="380" r="3" fill="#f97316" opacity="0.8" />
  <circle cx="190" cy="270" r="2.5" fill="#fef08a" opacity="0.9" />
  <circle cx="480" cy="420" r="4" fill="#38bdf8" opacity="0.8" />
  <circle cx="510" cy="580" r="3.5" fill="#38bdf8" opacity="0.7" />
  <circle cx="410" cy="670" r="3" fill="#f97316" opacity="0.8" />
</svg>`,
    backgroundSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900" width="100%" height="100%">
  <defs>
    <radialGradient id="nBgGlow" cx="50%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#ea580c" stop-opacity="0.3" />
      <stop offset="50%" stop-color="#7c2d12" stop-opacity="0.15" />
      <stop offset="100%" stop-color="#020617" stop-opacity="0" />
    </radialGradient>
  </defs>
  <rect width="1440" height="900" fill="#08080c" />
  <circle cx="720" cy="350" r="600" fill="url(#nBgGlow)" />
  <!-- Hokage Monument Mountain Ridge Silhouette -->
  <path d="M0 720 Q300 660 600 680 T1200 670 Q1350 680 1440 700 L1440 900 L0 900 Z" fill="#0f172a" opacity="0.85" />
  <path d="M0 770 Q400 730 800 750 T1440 760 L1440 900 L0 900 Z" fill="#020617" />
  <!-- Subtle Giant Konoha Leaf Crest in sky -->
  <path d="M720 380 C680 340 650 390 680 430 C710 470 780 450 790 380 C800 300 700 280 640 330 C580 380 600 480 680 520 C780 570 890 440 840 330" stroke="#ea580c" stroke-width="4" opacity="0.18" fill="none" stroke-linecap="round" />
</svg>`
  },

  {
    id: 'batman',
    name: 'Batman',
    accent: '#facc15',
    glow: 'rgba(250, 204, 21, 0.3)',
    characterSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800" width="100%" height="100%">
  <defs>
    <radialGradient id="bMoonGlow" cx="50%" cy="30%" r="50%">
      <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.3" />
      <stop offset="50%" stop-color="#1e293b" stop-opacity="0.15" />
      <stop offset="100%" stop-color="#020617" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="bArmor" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#334155" />
      <stop offset="50%" stop-color="#1e293b" />
      <stop offset="100%" stop-color="#090d16" />
    </linearGradient>
    <linearGradient id="bCape" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#1e293b" />
      <stop offset="60%" stop-color="#0f172a" />
      <stop offset="100%" stop-color="#020617" />
    </linearGradient>
    <linearGradient id="bGold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fef08a" />
      <stop offset="50%" stop-color="#eab308" />
      <stop offset="100%" stop-color="#a16207" />
    </linearGradient>
    <filter id="bEyeGlow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="4" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  </defs>

  <!-- Ambient Gotham Moon Glow -->
  <circle cx="300" cy="300" r="280" fill="url(#bMoonGlow)" />

  <!-- Massive Billowing Scalloped Bat Cape -->
  <path d="M80 780 C60 480 180 340 230 300 C370 300 490 480 520 780 C470 730 430 760 380 710 C340 760 300 720 260 760 C210 710 160 760 80 780 Z" fill="url(#bCape)" stroke="#090d16" stroke-width="4" />

  <!-- Armored Torso with Segmented Plating -->
  <path d="M210 380 C240 360 360 360 390 380 L420 680 C360 700 240 700 180 680 Z" fill="url(#bArmor)" />
  <!-- Pectoral Armor Plates -->
  <path d="M215 390 L295 400 L295 490 L210 470 Z" fill="#1e293b" stroke="#475569" stroke-width="2" />
  <path d="M385 390 L305 400 L305 490 L390 470 Z" fill="#1e293b" stroke="#475569" stroke-width="2" />
  <!-- Abdominal Armor Segments -->
  <path d="M230 500 L295 510 L295 555 L235 550 Z" fill="#0f172a" stroke="#334155" stroke-width="1.5" />
  <path d="M370 500 L305 510 L305 555 L365 550 Z" fill="#0f172a" stroke="#334155" stroke-width="1.5" />
  <path d="M238 565 L295 575 L295 620 L242 615 Z" fill="#0f172a" stroke="#334155" stroke-width="1.5" />
  <path d="M362 565 L305 575 L305 620 L358 615 Z" fill="#0f172a" stroke="#334155" stroke-width="1.5" />

  <!-- Prominent Bat Insignia on Chest -->
  <path d="M300 420 L293 408 L283 416 C272 410 248 406 230 418 C215 428 210 448 205 455 C220 452 240 454 252 465 C260 458 274 457 282 462 C286 457 292 452 300 452 C308 452 314 457 318 462 C326 457 340 458 348 465 C360 454 380 452 395 455 C390 448 385 428 370 418 C352 406 328 410 317 416 L307 408 Z" fill="#020617" stroke="url(#bGold)" stroke-width="2.5" />

  <!-- Tactical Golden Utility Belt -->
  <rect x="220" y="640" width="160" height="32" rx="4" fill="url(#bGold)" stroke="#78350f" stroke-width="2" />
  <rect x="230" y="644" width="22" height="24" rx="2" fill="#d97706" />
  <rect x="260" y="644" width="22" height="24" rx="2" fill="#d97706" />
  <rect x="290" y="642" width="20" height="28" rx="2" fill="#fef08a" stroke="#b45309" stroke-width="1.5" />
  <rect x="318" y="644" width="22" height="24" rx="2" fill="#d97706" />
  <rect x="348" y="644" width="22" height="24" rx="2" fill="#d97706" />

  <!-- Armored Cowl Neck -->
  <path d="M250 320 L240 380 C270 395 330 395 360 380 L350 320 Z" fill="#0f172a" stroke="#334155" stroke-width="2" />

  <!-- Chiseled Stern Jaw & Mouth Opening -->
  <path d="M260 270 L260 300 L275 320 L325 320 L340 300 L340 270 Z" fill="#fbcfe8" />
  <!-- Stubble & Shadow on Jaw -->
  <path d="M260 285 C270 320 330 320 340 285 L330 315 L270 315 Z" fill="#0f172a" opacity="0.35" />
  <!-- Stern Line Mouth -->
  <path d="M280 305 L320 305" stroke="#713f12" stroke-width="3" stroke-linecap="round" />

  <!-- The Dark Knight Cowl Head & Pointed Ears -->
  <path d="M240 180 L230 70 L265 160 C280 150 320 150 335 160 L370 70 L360 180 C380 220 380 270 345 285 L345 270 L330 250 L270 250 L255 270 L255 285 C220 270 220 220 240 180 Z" fill="#090d16" stroke="#1e293b" stroke-width="3" />

  <!-- Cowl Brow Line & Nose Guard -->
  <path d="M255 240 L300 255 L345 240 L300 285 Z" fill="#0f172a" stroke="#334155" stroke-width="1.5" />

  <!-- Glowing Tactical White Slit Eyes -->
  <g filter="url(#bEyeGlow)">
    <!-- Left Eye -->
    <polygon points="262,238 288,245 285,250 265,246" fill="#ffffff" />
    <!-- Right Eye -->
    <polygon points="338,238 312,245 315,250 335,246" fill="#ffffff" />
  </g>

  <!-- Heavy Armored Pauldrons (Shoulders) -->
  <path d="M150 420 C180 370 220 370 230 400 L210 500 C170 480 150 450 150 420 Z" fill="#1e293b" stroke="#334155" stroke-width="2" />
  <path d="M450 420 C420 370 380 370 370 400 L390 500 C430 480 450 450 450 420 Z" fill="#1e293b" stroke="#334155" stroke-width="2" />
</svg>`,
    backgroundSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900" width="100%" height="100%">
  <defs>
    <radialGradient id="bBatSignal" cx="75%" cy="20%" r="45%">
      <stop offset="0%" stop-color="#fef08a" stop-opacity="0.3" />
      <stop offset="40%" stop-color="#eab308" stop-opacity="0.12" />
      <stop offset="100%" stop-color="#020617" stop-opacity="0" />
    </radialGradient>
  </defs>
  <rect width="1440" height="900" fill="#05070e" />
  <!-- Gotham Full Moon / Cloud Rim -->
  <circle cx="1080" cy="180" r="140" fill="#f8fafc" opacity="0.08" />
  <circle cx="1080" cy="180" r="280" fill="url(#bBatSignal)" />
  <!-- Gotham City Skyline Silhouette -->
  <path d="M0 550 L80 550 L80 480 L120 480 L120 420 L150 420 L150 620 L240 620 L240 380 L290 380 L290 340 L300 300 L310 340 L310 500 L380 500 L380 440 L450 440 L450 580 L520 580 L520 360 L570 360 L570 470 L640 470 L640 600 L760 600 L760 320 L800 320 L800 240 L810 210 L820 240 L820 480 L900 480 L900 390 L980 390 L980 560 L1080 560 L1080 350 L1140 350 L1140 500 L1220 500 L1220 410 L1300 410 L1300 580 L1440 580 L1440 900 L0 900 Z" fill="#0b0f19" opacity="0.9" />
  <path d="M0 680 L200 650 L400 680 L700 640 L1000 670 L1440 650 L1440 900 L0 900 Z" fill="#020408" />
  <!-- Rain Streaks -->
  <line x1="100" y1="100" x2="60" y2="240" stroke="#38bdf8" stroke-width="1" opacity="0.2" />
  <line x1="300" y1="200" x2="260" y2="340" stroke="#38bdf8" stroke-width="1" opacity="0.15" />
  <line x1="600" y1="80" x2="560" y2="220" stroke="#38bdf8" stroke-width="1" opacity="0.25" />
  <line x1="900" y1="150" x2="860" y2="290" stroke="#38bdf8" stroke-width="1" opacity="0.2" />
  <line x1="1200" y1="120" x2="1160" y2="260" stroke="#38bdf8" stroke-width="1" opacity="0.2" />
</svg>`
  },

  {
    id: 'iron-man',
    name: 'Iron Man',
    accent: '#ef4444',
    glow: 'rgba(56, 189, 248, 0.45)',
    characterSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800" width="100%" height="100%">
  <defs>
    <radialGradient id="imArcGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#ffffff" />
      <stop offset="25%" stop-color="#38bdf8" />
      <stop offset="65%" stop-color="#0284c7" stop-opacity="0.8" />
      <stop offset="100%" stop-color="#0284c7" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="imCrimson" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ef4444" />
      <stop offset="40%" stop-color="#b91c1c" />
      <stop offset="100%" stop-color="#7f1d1d" />
    </linearGradient>
    <linearGradient id="imGold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fde047" />
      <stop offset="50%" stop-color="#eab308" />
      <stop offset="100%" stop-color="#a16207" />
    </linearGradient>
    <filter id="imReactorBloom" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="12" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  </defs>

  <!-- High-Tech Workshop Ambient Aura -->
  <circle cx="300" cy="400" r="280" fill="url(#imArcGlow)" opacity="0.3" />

  <!-- Armored Shoulders & Torso -->
  <path d="M120 480 C140 370 200 360 240 360 L360 360 C400 360 460 370 480 480 L520 780 L80 780 Z" fill="url(#imCrimson)" stroke="#450a0a" stroke-width="3" />

  <!-- Gold Shoulder Pauldron Insets -->
  <path d="M130 450 C160 400 210 390 230 420 L210 520 C170 510 140 480 130 450 Z" fill="url(#imGold)" stroke="#78350f" stroke-width="2" />
  <path d="M470 450 C440 400 390 390 370 420 L390 520 C430 510 460 480 470 450 Z" fill="url(#imGold)" stroke="#78350f" stroke-width="2" />

  <!-- Sculpted Pectoral Armor Plating -->
  <polygon points="235,400 295,410 295,540 210,510" fill="url(#imCrimson)" stroke="#991b1b" stroke-width="3" />
  <polygon points="365,400 305,410 305,540 390,510" fill="url(#imCrimson)" stroke="#991b1b" stroke-width="3" />

  <!-- Center Chest Triangular Arc Reactor Unibeam -->
  <g filter="url(#imReactorBloom)">
    <!-- Outer Reactor Housing -->
    <polygon points="300,430 355,525 245,525" fill="#0f172a" stroke="#38bdf8" stroke-width="4" stroke-linejoin="round" />
    <polygon points="300,442 345,518 255,518" fill="url(#imArcGlow)" />
    <!-- Bright Radiant Core -->
    <circle cx="300" cy="490" r="18" fill="#ffffff" />
    <circle cx="300" cy="490" r="32" stroke="#38bdf8" stroke-width="3" fill="none" opacity="0.8" />
  </g>

  <!-- Neck Armor Ring -->
  <path d="M250 320 L240 370 C275 385 325 385 360 370 L350 320 Z" fill="url(#imGold)" stroke="#78350f" stroke-width="2" />

  <!-- The Iron Man Mark Helmet -->
  <!-- Helmet Dome (Crimson) -->
  <path d="M225 200 C225 110 375 110 375 200 C375 240 370 290 350 320 C325 335 275 335 250 320 C230 290 225 240 225 200 Z" fill="url(#imCrimson)" stroke="#450a0a" stroke-width="3" />

  <!-- Iconic Gold Faceplate -->
  <path d="M245 175 L280 155 L320 155 L355 175 L362 235 L345 250 L345 295 L325 315 L275 315 L255 295 L255 250 L238 235 Z" fill="url(#imGold)" stroke="#78350f" stroke-width="2.5" />

  <!-- Brow & Cheek Contour Lines -->
  <path d="M255 210 L300 225 L345 210" stroke="#78350f" stroke-width="2" fill="none" />
  <path d="M260 270 L280 280 L320 280 L340 270" stroke="#78350f" stroke-width="2" fill="none" />

  <!-- Glowing Cyan Slit Lenses -->
  <g filter="url(#imReactorBloom)">
    <polygon points="260,225 290,232 288,239 262,235" fill="#ffffff" stroke="#38bdf8" stroke-width="1.5" />
    <polygon points="340,225 310,232 312,239 338,235" fill="#ffffff" stroke="#38bdf8" stroke-width="1.5" />
  </g>
</svg>`,
    backgroundSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900" width="100%" height="100%">
  <defs>
    <radialGradient id="imHolo" cx="50%" cy="40%" r="60%">
      <stop offset="0%" stop-color="#0284c7" stop-opacity="0.25" />
      <stop offset="40%" stop-color="#b91c1c" stop-opacity="0.15" />
      <stop offset="100%" stop-color="#030712" stop-opacity="0" />
    </radialGradient>
  </defs>
  <rect width="1440" height="900" fill="#0a0507" />
  <circle cx="720" cy="400" r="550" fill="url(#imHolo)" />
  <!-- Holographic HUD Rings & Schematics -->
  <circle cx="720" cy="400" r="380" stroke="#38bdf8" stroke-width="1.5" opacity="0.2" stroke-dasharray="12 8" fill="none" />
  <circle cx="720" cy="400" r="260" stroke="#38bdf8" stroke-width="1" opacity="0.15" stroke-dasharray="4 6" fill="none" />
  <line x1="220" y1="400" x2="1220" y2="400" stroke="#38bdf8" stroke-width="1" opacity="0.12" stroke-dasharray="8 8" />
  <line x1="720" y1="100" x2="720" y2="700" stroke="#38bdf8" stroke-width="1" opacity="0.12" stroke-dasharray="8 8" />
</svg>`
  },

  {
    id: 'spider-man',
    name: 'Spider-Man',
    accent: '#ef4444',
    glow: 'rgba(239, 68, 68, 0.4)',
    characterSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800" width="100%" height="100%">
  <defs>
    <linearGradient id="spRed" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f87171" />
      <stop offset="50%" stop-color="#ef4444" />
      <stop offset="100%" stop-color="#b91c1c" />
    </linearGradient>
    <linearGradient id="spBlue" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#38bdf8" />
      <stop offset="60%" stop-color="#0284c7" />
      <stop offset="100%" stop-color="#0f172a" />
    </linearGradient>
  </defs>
  <!-- Atmospheric Web Circle -->
  <circle cx="300" cy="380" r="280" fill="url(#spRed)" opacity="0.2" />

  <!-- Torso & Blue Insets -->
  <path d="M160 460 C200 410 400 410 440 460 L480 780 L120 780 Z" fill="url(#spBlue)" />
  <path d="M220 430 L380 430 L350 780 L250 780 Z" fill="url(#spRed)" />

  <!-- Spider Chest Emblem -->
  <path d="M300 460 L292 485 L285 495 C285 515 292 535 300 545 C308 535 315 515 315 495 L308 485 Z" fill="#0f172a" />
  <path d="M292 480 L265 450 L240 470" stroke="#0f172a" stroke-width="4" stroke-linecap="round" fill="none" />
  <path d="M308 480 L335 450 L360 470" stroke="#0f172a" stroke-width="4" stroke-linecap="round" fill="none" />
  <path d="M290 500 L250 490 L230 520" stroke="#0f172a" stroke-width="4" stroke-linecap="round" fill="none" />
  <path d="M310 500 L350 490 L370 520" stroke="#0f172a" stroke-width="4" stroke-linecap="round" fill="none" />

  <!-- Head & Mask -->
  <path d="M220 250 C220 140 380 140 380 250 C380 340 340 380 300 380 C260 380 220 340 220 250 Z" fill="url(#spRed)" stroke="#991b1b" stroke-width="3" />

  <!-- Web Lines on Mask -->
  <path d="M300 150 L300 380" stroke="#0f172a" stroke-width="2.5" />
  <path d="M220 250 L380 250" stroke="#0f172a" stroke-width="2.5" />
  <path d="M240 180 L360 320" stroke="#0f172a" stroke-width="2" />
  <path d="M360 180 L240 320" stroke="#0f172a" stroke-width="2" />
  <!-- Concentric Web Rings -->
  <circle cx="300" cy="250" r="35" stroke="#0f172a" stroke-width="2" fill="none" />
  <circle cx="300" cy="250" r="75" stroke="#0f172a" stroke-width="2" fill="none" />

  <!-- Expressive White Spider-Lenses -->
  <path d="M240 220 C270 215 285 240 288 275 C275 285 250 280 235 255 Z" fill="#ffffff" stroke="#0f172a" stroke-width="6" stroke-linejoin="round" />
  <path d="M360 220 C330 215 315 240 312 275 C325 285 350 280 365 255 Z" fill="#ffffff" stroke="#0f172a" stroke-width="6" stroke-linejoin="round" />
</svg>`,
    backgroundSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900" width="100%" height="100%">
  <rect width="1440" height="900" fill="#080711" />
  <!-- Giant Web Radial in Sky -->
  <g stroke="#ef4444" opacity="0.15" stroke-width="1.5" fill="none">
    <circle cx="720" cy="450" r="150" />
    <circle cx="720" cy="450" r="300" />
    <circle cx="720" cy="450" r="480" />
    <line x1="0" y1="0" x2="1440" y2="900" />
    <line x1="1440" y1="0" x2="0" y2="900" />
    <line x1="720" y1="0" x2="720" y2="900" />
    <line x1="0" y1="450" x2="1440" y2="450" />
  </g>
</svg>`
  }
];

// Helper to write generic character template for remaining characters
const otherCharacters = [
  { id: 'superman', name: 'Superman', accent: '#3b82f6', symbol: 'S-Shield', color1: '#1d4ed8', color2: '#dc2626' },
  { id: 'sherlock', name: 'Sherlock Holmes', accent: '#d97706', symbol: 'Baker St', color1: '#78350f', color2: '#d97706' },
  { id: 'thomas-shelby', name: 'Thomas Shelby', accent: '#71717a', symbol: 'Razor Cap', color1: '#27272a', color2: '#52525b' },
  { id: 'john-wick', name: 'John Wick', accent: '#fbbf24', symbol: 'Continental', color1: '#0f172a', color2: '#d97706' },
  { id: 'goku', name: 'Son Goku', accent: '#eab308', symbol: 'Super Saiyan', color1: '#ea580c', color2: '#facc15' },
  { id: 'tony-stark', name: 'Tony Stark', accent: '#06b6d4', symbol: 'Stark Arc', color1: '#0e7490', color2: '#06b6d4' },
  { id: 'vigilante', name: 'The Vigilante', accent: '#38bdf8', symbol: 'Tactical', color1: '#0f172a', color2: '#38bdf8' },
  { id: 'stoic', name: 'The Stoic', accent: '#a8a29e', symbol: 'Pillar', color1: '#44403c', color2: '#a8a29e' },
  { id: 'strategist', name: 'The Strategist', accent: '#a855f7', symbol: 'Sovereign', color1: '#3b0764', color2: '#a855f7' },
  { id: 'ronin', name: 'The Ronin', accent: '#f43f5e', symbol: 'Enso Blade', color1: '#4c0519', color2: '#f43f5e' }
];

for (const c of otherCharacters) {
  characters.push({
    id: c.id,
    name: c.name,
    accent: c.accent,
    glow: c.accent + '66',
    characterSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800" width="100%" height="100%">
  <defs>
    <radialGradient id="${c.id}Glow" cx="50%" cy="40%" r="60%">
      <stop offset="0%" stop-color="${c.color2}" stop-opacity="0.5" />
      <stop offset="50%" stop-color="${c.color1}" stop-opacity="0.2" />
      <stop offset="100%" stop-color="#000000" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="${c.id}Grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${c.color2}" />
      <stop offset="100%" stop-color="${c.color1}" />
    </linearGradient>
  </defs>
  <circle cx="300" cy="380" r="280" fill="url(#${c.id}Glow)" />
  <!-- Heroic Silhouette Body -->
  <path d="M140 780 C150 480 200 370 240 350 L360 350 C400 370 450 480 460 780 Z" fill="url(#${c.id}Grad)" />
  <!-- Head & Identity Emblem -->
  <ellipse cx="300" cy="240" rx="75" ry="95" fill="url(#${c.id}Grad)" stroke="${c.accent}" stroke-width="3" />
  <!-- Identity Emblem Core -->
  <circle cx="300" cy="460" r="55" fill="#0f172a" stroke="${c.accent}" stroke-width="4" />
  <text x="300" y="468" fill="${c.accent}" font-family="sans-serif" font-size="20" font-weight="bold" text-anchor="middle">${c.symbol}</text>
  <!-- High Collar / Armor Details -->
  <path d="M220 340 L300 390 L380 340 L300 420 Z" fill="#ffffff" opacity="0.15" />
</svg>`,
    backgroundSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900" width="100%" height="100%">
  <defs>
    <radialGradient id="${c.id}Bg" cx="50%" cy="30%" r="70%">
      <stop offset="0%" stop-color="${c.color2}" stop-opacity="0.25" />
      <stop offset="60%" stop-color="${c.color1}" stop-opacity="0.1" />
      <stop offset="100%" stop-color="#05050a" stop-opacity="0" />
    </radialGradient>
  </defs>
  <rect width="1440" height="900" fill="#06070d" />
  <circle cx="720" cy="350" r="550" fill="url(#${c.id}Bg)" />
  <circle cx="720" cy="400" r="320" stroke="${c.accent}" stroke-width="1.5" opacity="0.15" stroke-dasharray="10 8" fill="none" />
</svg>`
  });
}

// Generate files
for (const char of characters) {
  const dir = path.join(charactersDir, char.id);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  fs.writeFileSync(path.join(dir, 'character.svg'), char.characterSvg.trim(), 'utf8');
  fs.writeFileSync(path.join(dir, 'background.svg'), char.backgroundSvg.trim(), 'utf8');
  console.log(`Generated assets for ${char.name} (${char.id})`);
}

console.log('All character assets generated successfully!');
