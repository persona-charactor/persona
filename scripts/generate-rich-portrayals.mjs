import fs from 'fs';
import path from 'path';

const charactersBaseDir = path.resolve('public', 'characters');

function saveAsset(subPath, content) {
  const fullPath = path.join(charactersBaseDir, subPath);
  const dir = path.dirname(fullPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(fullPath, content.trim(), 'utf8');
}

// 1. BATMAN - Robert Pattinson (The Batman 2022)
const batmanPattinsonSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800" width="100%" height="100%">
  <defs>
    <radialGradient id="rbAtmosphere" cx="50%" cy="35%" r="65%">
      <stop offset="0%" stop-color="#b45309" stop-opacity="0.35" />
      <stop offset="45%" stop-color="#1e1b4b" stop-opacity="0.25" />
      <stop offset="100%" stop-color="#020617" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="rbCowl" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#262626" />
      <stop offset="40%" stop-color="#171717" />
      <stop offset="100%" stop-color="#0a0a0a" />
    </linearGradient>
    <linearGradient id="rbSkin" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#fbcfe8" />
      <stop offset="50%" stop-color="#f5d0c5" />
      <stop offset="100%" stop-color="#d4a39b" />
    </linearGradient>
    <linearGradient id="rbArmor" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#334155" />
      <stop offset="60%" stop-color="#1e293b" />
      <stop offset="100%" stop-color="#090d16" />
    </linearGradient>
    <filter id="rbEyeShadow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="3" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  </defs>

  <!-- Dramatic Gotham Amber & Rain Flare -->
  <circle cx="300" cy="360" r="280" fill="url(#rbAtmosphere)" />

  <!-- Heavy Scalloped Cape Framing Silhouettes -->
  <path d="M70 780 C50 460 160 320 220 280 C380 280 490 460 530 780 C480 740 430 760 380 720 C340 760 300 730 260 760 C210 720 160 760 70 780 Z" fill="#090d16" stroke="#171717" stroke-width="4" />

  <!-- Tactical Ballistic Collar & Armor Plates (2022 Pattinson Suit) -->
  <path d="M190 420 L150 490 L180 780 L420 780 L450 490 L410 420 Z" fill="url(#rbArmor)" />
  <!-- High Stiffened Collar -->
  <path d="M210 330 L200 440 C260 465 340 465 400 440 L390 330 C350 360 250 360 210 330 Z" fill="#171717" stroke="#262626" stroke-width="2" />

  <!-- Chest Ballistic Plates with Dart Bat Emblem -->
  <path d="M220 440 L295 450 L295 560 L210 530 Z" fill="#1e293b" stroke="#334155" stroke-width="2" />
  <path d="M380 440 L305 450 L305 560 L390 530 Z" fill="#1e293b" stroke="#334155" stroke-width="2" />
  <!-- Handcrafted Bat Knives Emblem -->
  <path d="M300 460 L280 480 L260 475 L285 495 L270 515 L300 500 L330 515 L315 495 L340 475 L320 480 Z" fill="#090d16" stroke="#ca8a04" stroke-width="2" />

  <!-- Pattinson Jawline & Mouth Opening (Authentic actor facial contour) -->
  <path d="M252 260 L250 305 L268 332 L300 340 L332 332 L350 305 L348 260 Z" fill="url(#rbSkin)" />
  <!-- Stubble Texture on Chiseled Square Jaw -->
  <path d="M255 285 C265 330 335 330 345 285 L335 330 L300 338 L265 330 Z" fill="#090d16" opacity="0.45" />
  <!-- Stern Lip Contour -->
  <path d="M278 308 Q300 306 322 308" stroke="#881337" stroke-width="3" stroke-linecap="round" fill="none" />
  <path d="M285 320 Q300 324 315 320" stroke="#713f12" stroke-width="1.5" stroke-linecap="round" fill="none" />

  <!-- Handcrafted Leather Cowl (Distinctive 2022 Brow & Stitching) -->
  <path d="M235 170 L220 40 L260 145 C275 135 325 135 340 145 L380 40 L365 170 C390 220 390 270 350 275 L348 255 L335 240 L265 240 L252 255 L250 275 C210 270 210 220 235 170 Z" fill="url(#rbCowl)" stroke="#262626" stroke-width="3.5" />

  <!-- Nose Guard & Sculpted Brow Ridge -->
  <path d="M250 230 L300 245 L350 230 L300 282 Z" fill="#171717" stroke="#404040" stroke-width="1.5" />
  <!-- Cowl Seam Lines (Pattinson suit detail) -->
  <path d="M300 140 L300 240" stroke="#404040" stroke-width="1.5" stroke-dasharray="3 3" />

  <!-- Eyes with Iconic Dark Mascara Eye Shadow Rim (Robert Pattinson hallmark) -->
  <g filter="url(#rbEyeShadow)">
    <circle cx="272" cy="235" r="14" fill="#090d16" opacity="0.85" />
    <circle cx="328" cy="235" r="14" fill="#090d16" opacity="0.85" />
    <!-- Intense Focused Human Eyes -->
    <ellipse cx="273" cy="236" rx="9" ry="6" fill="#ffffff" />
    <circle cx="274" cy="236" r="4.5" fill="#38bdf8" />
    <circle cx="274" cy="236" r="2.2" fill="#090d16" />
    <circle cx="275" cy="235" r="1" fill="#ffffff" />

    <ellipse cx="327" cy="236" rx="9" ry="6" fill="#ffffff" />
    <circle cx="326" cy="236" r="4.5" fill="#38bdf8" />
    <circle cx="326" cy="236" r="2.2" fill="#090d16" />
    <circle cx="327" cy="235" r="1" fill="#ffffff" />
  </g>
</svg>`;

// 2. BATMAN - Christian Bale (The Dark Knight 2008)
const batmanBaleSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800" width="100%" height="100%">
  <defs>
    <radialGradient id="cbSky" cx="50%" cy="30%" r="65%">
      <stop offset="0%" stop-color="#0284c7" stop-opacity="0.3" />
      <stop offset="50%" stop-color="#0f172a" stop-opacity="0.2" />
      <stop offset="100%" stop-color="#020617" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="cbGold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fef08a" />
      <stop offset="50%" stop-color="#eab308" />
      <stop offset="100%" stop-color="#854d0e" />
    </linearGradient>
  </defs>
  <circle cx="300" cy="350" r="280" fill="url(#cbSky)" />
  <!-- Sleek Nolan Molded Carbon Armor -->
  <path d="M100 780 C80 480 180 340 230 300 C370 300 480 480 500 780 Z" fill="#090d16" />
  <path d="M200 400 L240 370 L360 370 L400 400 L420 700 L180 700 Z" fill="#1e293b" stroke="#334155" stroke-width="2" />
  <!-- Gold Scalloped Utility Belt (Christian Bale hallmark) -->
  <rect x="220" y="660" width="160" height="28" rx="3" fill="url(#cbGold)" />
  <!-- Sleek Angular Bale Cowl -->
  <path d="M245 170 L235 60 L270 150 C285 145 315 145 330 150 L365 60 L355 170 C380 220 380 260 345 280 L342 265 L258 265 L255 280 C220 260 220 220 245 170 Z" fill="#090d16" stroke="#334155" stroke-width="2" />
  <!-- Bale Jaw Contour -->
  <path d="M260 265 L260 295 L275 315 L325 315 L340 295 L340 265 Z" fill="#fed7aa" />
  <path d="M280 300 L320 300" stroke="#78350f" stroke-width="2" stroke-linecap="round" />
  <!-- Glowing White Tactical Slits -->
  <polygon points="265,240 290,246 288,252 267,248" fill="#ffffff" />
  <polygon points="335,240 310,246 312,252 333,248" fill="#ffffff" />
</svg>`;

// 3. THOMAS SHELBY - Cillian Murphy (Peaky Blinders)
const thomasShelbySvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800" width="100%" height="100%">
  <defs>
    <radialGradient id="tsSmoke" cx="50%" cy="40%" r="60%">
      <stop offset="0%" stop-color="#f97316" stop-opacity="0.25" />
      <stop offset="40%" stop-color="#78350f" stop-opacity="0.18" />
      <stop offset="100%" stop-color="#09090b" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="tsCoat" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#27272a" />
      <stop offset="50%" stop-color="#18181b" />
      <stop offset="100%" stop-color="#09090b" />
    </linearGradient>
    <linearGradient id="tsCap" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#52525b" />
      <stop offset="50%" stop-color="#3f3f46" />
      <stop offset="100%" stop-color="#27272a" />
    </linearGradient>
    <linearGradient id="tsSkin" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#fed7aa" />
      <stop offset="60%" stop-color="#fcd34d" stop-opacity="0.8" />
      <stop offset="100%" stop-color="#e2e8f0" />
    </linearGradient>
  </defs>

  <!-- Industrial Birmingham Ambient Glow -->
  <circle cx="300" cy="350" r="280" fill="url(#tsSmoke)" />

  <!-- Heavy Peaked-Lapel Wool Overcoat -->
  <path d="M120 780 C110 520 180 440 220 420 L380 420 C420 440 490 520 480 780 Z" fill="url(#tsCoat)" stroke="#3f3f46" stroke-width="2" />
  <!-- Overcoat Lapels -->
  <polygon points="220,420 280,560 210,640 170,480" fill="#27272a" stroke="#52525b" stroke-width="1.5" />
  <polygon points="380,420 320,560 390,640 430,480" fill="#27272a" stroke="#52525b" stroke-width="1.5" />

  <!-- White Spearpoint Shirt Collar & Red Silk Necktie -->
  <polygon points="280,430 300,470 320,430 300,440" fill="#ffffff" stroke="#e4e4e7" stroke-width="1" />
  <polygon points="296,445 304,445 308,600 292,600" fill="#991b1b" />
  <!-- Gold Collar Pin -->
  <line x1="275" y1="440" x2="325" y2="440" stroke="#facc15" stroke-width="3" stroke-linecap="round" />

  <!-- Cillian Murphy's Distinctive Facial Contours (Razor-Sharp Cheekbones) -->
  <!-- Neck -->
  <path d="M265 370 L265 435 C285 445 315 445 335 435 L335 370 Z" fill="url(#tsSkin)" />
  <!-- Face Contour -->
  <path d="M235 270 C230 340 260 375 300 375 C340 375 370 340 365 270 C365 240 350 230 300 230 C250 230 235 240 235 270 Z" fill="url(#tsSkin)" />

  <!-- Cillian Murphy's Sculpted Razor Cheekbones (Shadows) -->
  <path d="M238 290 Q255 315 275 330" stroke="#a8a29e" stroke-width="2" fill="none" opacity="0.6" />
  <path d="M362 290 Q345 315 325 330" stroke="#a8a29e" stroke-width="2" fill="none" opacity="0.6" />

  <!-- Severe Cold Piercing Blue Eyes (Murphy's hallmark) -->
  <ellipse cx="268" cy="275" rx="10" ry="6" fill="#ffffff" />
  <circle cx="269" cy="275" r="4.5" fill="#38bdf8" />
  <circle cx="269" cy="275" r="2" fill="#09090b" />
  <circle cx="270" cy="274" r="1" fill="#ffffff" />
  <path d="M255 265 L285 268" stroke="#3f3f46" stroke-width="3.5" stroke-linecap="round" />

  <ellipse cx="332" cy="275" rx="10" ry="6" fill="#ffffff" />
  <circle cx="331" cy="275" r="4.5" fill="#38bdf8" />
  <circle cx="331" cy="275" r="2" fill="#09090b" />
  <circle cx="332" cy="274" r="1" fill="#ffffff" />
  <path d="M345 265 L315 268" stroke="#3f3f46" stroke-width="3.5" stroke-linecap="round" />

  <!-- Straight Chiseled Nose & Lips -->
  <path d="M300 270 L298 310 L305 310" stroke="#a8a29e" stroke-width="2" stroke-linecap="round" fill="none" />
  <path d="M282 335 Q300 332 318 335" stroke="#713f12" stroke-width="2.5" stroke-linecap="round" fill="none" />

  <!-- Lit Cigarette between lips with Glowing Orange Ember -->
  <line x1="310" y1="334" x2="355" y2="345" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" />
  <!-- Orange Ember -->
  <circle cx="356" cy="345" r="3.5" fill="#ea580c" />
  <circle cx="356" cy="345" r="2" fill="#fef08a" />
  <!-- Smoke Wisps curling upward -->
  <path d="M358 343 Q375 320 370 290 T385 240" stroke="#e4e4e7" stroke-width="2" fill="none" opacity="0.4" stroke-linecap="round" />

  <!-- Iconic Tilted Peaky Blinders Newsboy Flat Cap -->
  <!-- Undercut hair visible beneath cap -->
  <path d="M232 260 L242 285 L245 260 Z" fill="#18181b" />
  <path d="M368 260 L358 285 L355 260 Z" fill="#18181b" />
  <!-- Cap Crown Dome (Baggy 8-panel tweed shape) -->
  <path d="M195 230 C205 150 280 120 350 140 C405 160 410 210 395 235 C350 215 245 215 195 230 Z" fill="url(#tsCap)" stroke="#18181b" stroke-width="3" />
  <!-- Peaked Cap Visor with Razor Blade Shadow -->
  <path d="M205 235 Q300 210 395 235 C380 250 220 250 205 235 Z" fill="#27272a" stroke="#18181b" stroke-width="2.5" />
</svg>`;

// 4. SUPERMAN - Henry Cavill (Man of Steel)
const supermanCavillSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800" width="100%" height="100%">
  <defs>
    <radialGradient id="hcSolar" cx="50%" cy="25%" r="65%">
      <stop offset="0%" stop-color="#fde047" stop-opacity="0.45" />
      <stop offset="35%" stop-color="#0284c7" stop-opacity="0.3" />
      <stop offset="100%" stop-color="#030712" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="hcSuit" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1d4ed8" />
      <stop offset="50%" stop-color="#1e40af" />
      <stop offset="100%" stop-color="#0f172a" />
    </linearGradient>
    <linearGradient id="hcCape" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#dc2626" />
      <stop offset="60%" stop-color="#991b1b" />
      <stop offset="100%" stop-color="#450a0a" />
    </linearGradient>
    <linearGradient id="hcGold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fef08a" />
      <stop offset="50%" stop-color="#eab308" />
      <stop offset="100%" stop-color="#b45309" />
    </linearGradient>
  </defs>

  <!-- Radiant Solar Backlight -->
  <circle cx="300" cy="300" r="280" fill="url(#hcSolar)" />

  <!-- Crimson Billowing Cape draped over broad shoulders -->
  <path d="M120 780 C110 440 180 340 220 330 L380 330 C420 340 490 440 480 780 Z" fill="url(#hcCape)" />

  <!-- Sculpted Athletic Torso (Textured Man of Steel suit) -->
  <path d="M180 420 L160 480 L190 780 L410 780 L440 480 L420 420 Z" fill="url(#hcSuit)" stroke="#1e3a8a" stroke-width="2" />

  <!-- The Iconic Kryptonian "S" Shield of Hope (House of El) -->
  <polygon points="300,430 385,465 355,570 300,600 245,570 215,465" fill="#dc2626" stroke="url(#hcGold)" stroke-width="6" stroke-linejoin="round" />
  <polygon points="300,442 370,472 345,558 300,582 255,558 230,472" fill="url(#hcGold)" />
  <!-- Red S Glyphs in Negative Space -->
  <path d="M335 485 C320 475 285 470 270 490 C250 515 310 525 315 540 C320 560 280 570 260 555" stroke="#dc2626" stroke-width="14" stroke-linecap="round" fill="none" />

  <!-- Strong Heroic Cavill Neck & Chiseled Jawline -->
  <path d="M260 330 L260 410 C285 425 315 425 340 410 L340 330 Z" fill="#fed7aa" />
  <path d="M235 240 C235 340 265 365 300 365 C335 365 365 340 365 240 C365 200 345 190 300 190 C255 190 235 200 235 240 Z" fill="#fed7aa" />

  <!-- Chiseled Henry Cavill Features -->
  <path d="M255 258 L285 264" stroke="#1e293b" stroke-width="4.5" stroke-linecap="round" />
  <ellipse cx="270" cy="274" rx="11" ry="7" fill="#ffffff" />
  <circle cx="271" cy="274" r="5" fill="#0284c7" />
  <circle cx="271" cy="274" r="2.2" fill="#090d16" />

  <path d="M345 258 L315 264" stroke="#1e293b" stroke-width="4.5" stroke-linecap="round" />
  <ellipse cx="330" cy="274" rx="11" ry="7" fill="#ffffff" />
  <circle cx="329" cy="274" r="5" fill="#0284c7" />
  <circle cx="329" cy="274" r="2.2" fill="#090d16" />

  <!-- Classic Dark Swept-Back Hair with Signature Spit-Curl -->
  <path d="M230 220 C230 140 370 140 370 220 C370 170 330 160 300 160 C260 160 240 180 230 220 Z" fill="#090d16" />
  <!-- Signature Spit Curl on Forehead -->
  <path d="M295 180 Q305 215 290 230 Q285 210 295 180 Z" fill="#090d16" />
</svg>`;

// 5. NARUTO UZUMAKI - Anime (Classic Look)
const narutoAnimeSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800" width="100%" height="100%">
  <defs>
    <radialGradient id="naRasengan" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#ffffff" />
      <stop offset="25%" stop-color="#38bdf8" />
      <stop offset="65%" stop-color="#0284c7" stop-opacity="0.8" />
      <stop offset="100%" stop-color="#f97316" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="naAura" cx="50%" cy="40%" r="55%">
      <stop offset="0%" stop-color="#fb923c" stop-opacity="0.55" />
      <stop offset="60%" stop-color="#ea580c" stop-opacity="0.25" />
      <stop offset="100%" stop-color="#000000" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="naHair" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fef08a" />
      <stop offset="45%" stop-color="#eab308" />
      <stop offset="100%" stop-color="#ca8a04" />
    </linearGradient>
    <linearGradient id="naJacket" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fb923c" />
      <stop offset="60%" stop-color="#ea580c" />
      <stop offset="100%" stop-color="#c2410c" />
    </linearGradient>
  </defs>

  <!-- Golden Chakra Aura -->
  <circle cx="300" cy="380" r="280" fill="url(#naAura)" />

  <!-- Orange & Navy Jumpsuit Torso -->
  <path d="M180 450 C210 430 270 425 300 425 C330 425 390 430 420 450 L445 780 L155 780 Z" fill="url(#naJacket)" />
  <path d="M180 450 C210 430 260 425 300 425 C340 425 390 430 420 450 L425 560 C385 540 330 535 300 535 C270 535 215 540 175 560 Z" fill="#0f172a" />
  <!-- White High Collar -->
  <path d="M210 390 L200 440 C240 470 360 470 400 440 L390 390 C360 410 240 410 210 390 Z" fill="#ffffff" stroke="#e2e8f0" stroke-width="3" />

  <!-- Face & Cheeks with Whisker Marks -->
  <path d="M225 240 C225 350 260 380 300 380 C340 380 375 350 375 240 C375 200 365 200 300 200 C235 200 225 200 225 240 Z" fill="#fed7aa" />

  <!-- Whisker Marks -->
  <path d="M238 295 Q255 293 268 296" stroke="#9a3412" stroke-width="3.5" stroke-linecap="round" />
  <path d="M235 306 Q255 305 270 308" stroke="#9a3412" stroke-width="3.5" stroke-linecap="round" />
  <path d="M240 317 Q256 317 268 320" stroke="#9a3412" stroke-width="3.5" stroke-linecap="round" />
  <path d="M362 295 Q345 293 332 296" stroke="#9a3412" stroke-width="3.5" stroke-linecap="round" />
  <path d="M365 306 Q345 305 330 308" stroke="#9a3412" stroke-width="3.5" stroke-linecap="round" />
  <path d="M360 317 Q344 317 332 320" stroke="#9a3412" stroke-width="3.5" stroke-linecap="round" />

  <!-- Determined Blue Eyes -->
  <ellipse cx="265" cy="274" rx="14" ry="9" fill="#ffffff" />
  <circle cx="267" cy="274" r="6.5" fill="#0284c7" />
  <circle cx="267" cy="274" r="3" fill="#0f172a" />
  <ellipse cx="335" cy="274" rx="14" ry="9" fill="#ffffff" />
  <circle cx="333" cy="274" r="6.5" fill="#0284c7" />
  <circle cx="333" cy="274" r="3" fill="#0f172a" />

  <!-- Confident Grin -->
  <path d="M275 335 Q300 350 325 335" stroke="#9a3412" stroke-width="3.5" stroke-linecap="round" fill="none" />

  <!-- Konoha Ninja Headband with Leaf Plate -->
  <rect x="220" y="202" width="160" height="34" rx="3" fill="#0f172a" />
  <rect x="250" y="202" width="100" height="34" rx="4" fill="#94a3b8" stroke="#334155" stroke-width="2" />
  <path d="M300 219 C294 216 290 221 294 225 C298 230 307 228 308 219 C310 209 297 206 289 212 C281 218 283 232 294 237 C307 243 322 225 316 211 C311 197 291 197 282 206 L273 197" stroke="#0f172a" stroke-width="2.5" fill="none" />

  <!-- Spiky Golden Hair -->
  <path d="M215 210 L180 165 L225 175 L200 115 L255 145 L260 75 L295 125 L320 65 L335 125 L375 80 L370 145 L420 120 L395 175 L445 170 L400 215 Z" fill="url(#naHair)" stroke="#a16207" stroke-width="2.5" />

  <!-- Glowing Rasengan Sphere -->
  <circle cx="440" cy="540" r="75" fill="url(#naRasengan)" />
  <circle cx="440" cy="540" r="25" fill="#ffffff" opacity="0.9" />
</svg>`;

// 6. GOKU - Super Saiyan (Dragon Ball Anime)
const gokuAnimeSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800" width="100%" height="100%">
  <defs>
    <radialGradient id="gkKi" cx="50%" cy="40%" r="60%">
      <stop offset="0%" stop-color="#fef08a" stop-opacity="0.6" />
      <stop offset="50%" stop-color="#eab308" stop-opacity="0.3" />
      <stop offset="100%" stop-color="#020617" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="gkHair" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fef9c3" />
      <stop offset="40%" stop-color="#facc15" />
      <stop offset="100%" stop-color="#ca8a04" />
    </linearGradient>
  </defs>
  <!-- Blinding Golden Ki Aura & Lightning -->
  <circle cx="300" cy="360" r="280" fill="url(#gkKi)" />
  <!-- Muscular Orange Turtle Gi & Blue Undershirt -->
  <path d="M140 780 C150 480 200 420 240 400 L360 400 C400 420 450 480 460 780 Z" fill="#ea580c" />
  <path d="M220 400 L300 480 L380 400 Z" fill="#1e3a8a" />
  <!-- Fierce Muscular Face -->
  <path d="M245 280 C245 370 270 395 300 395 C330 395 355 370 355 280 Z" fill="#fed7aa" />
  <!-- Intense Super Saiyan Turquoise Eyes -->
  <ellipse cx="275" cy="305" rx="10" ry="6" fill="#ffffff" />
  <circle cx="275" cy="305" r="4.5" fill="#2dd4bf" stroke="#0f172a" stroke-width="1.5" />
  <ellipse cx="325" cy="305" rx="10" ry="6" fill="#ffffff" />
  <circle cx="325" cy="305" r="4.5" fill="#2dd4bf" stroke="#0f172a" stroke-width="1.5" />
  <!-- Massive Golden Spiked Saiyan Hair -->
  <path d="M210 280 L160 210 L220 210 L170 120 L240 140 L210 50 L280 90 L300 20 L320 90 L390 50 L360 140 L430 120 L380 210 L440 210 L390 280 Z" fill="url(#gkHair)" stroke="#a16207" stroke-width="3" />
</svg>`;

// Standard Backgrounds
const gothamBgSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900" width="100%" height="100%">
  <rect width="1440" height="900" fill="#04060c" />
  <circle cx="1080" cy="180" r="160" fill="#38bdf8" opacity="0.08" />
  <path d="M0 600 L120 600 L120 480 L180 480 L240 640 L350 380 L420 500 L550 360 L680 600 L800 280 L880 480 L1020 380 L1180 500 L1300 420 L1440 580 L1440 900 L0 900 Z" fill="#090d16" />
</svg>`;

const birminghamBgSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900" width="100%" height="100%">
  <rect width="1440" height="900" fill="#09090b" />
  <path d="M0 650 Q400 580 800 620 T1440 600 L1440 900 L0 900 Z" fill="#18181b" />
  <line x1="200" y1="300" x2="200" y2="700" stroke="#27272a" stroke-width="18" />
  <line x1="450" y1="200" x2="450" y2="700" stroke="#27272a" stroke-width="24" />
  <line x1="900" y1="250" x2="900" y2="700" stroke="#27272a" stroke-width="20" />
</svg>`;

const metropolisBgSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900" width="100%" height="100%">
  <defs>
    <radialGradient id="sunGlow" cx="50%" cy="20%" r="60%">
      <stop offset="0%" stop-color="#fef08a" stop-opacity="0.3" />
      <stop offset="60%" stop-color="#0284c7" stop-opacity="0.15" />
      <stop offset="100%" stop-color="#030712" stop-opacity="0" />
    </radialGradient>
  </defs>
  <rect width="1440" height="900" fill="#050814" />
  <circle cx="720" cy="200" r="500" fill="url(#sunGlow)" />
</svg>`;

const konohaBgSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900" width="100%" height="100%">
  <rect width="1440" height="900" fill="#08070d" />
  <path d="M0 720 Q400 660 800 690 T1440 680 L1440 900 L0 900 Z" fill="#0f172a" />
</svg>`;

// Write all assets to their portrayal paths and root fallback paths
console.log('Writing portrayal assets...');

// Batman Pattinson
saveAsset('batman/pattinson/character.svg', batmanPattinsonSvg);
saveAsset('batman/pattinson/background.svg', gothamBgSvg);
saveAsset('batman/character.svg', batmanPattinsonSvg); // default fallback
saveAsset('batman/background.svg', gothamBgSvg);

// Batman Bale
saveAsset('batman/bale/character.svg', batmanBaleSvg);
saveAsset('batman/bale/background.svg', gothamBgSvg);

// Thomas Shelby Cillian Murphy
saveAsset('thomas-shelby/cillian-murphy/character.svg', thomasShelbySvg);
saveAsset('thomas-shelby/cillian-murphy/background.svg', birminghamBgSvg);
saveAsset('thomas-shelby/character.svg', thomasShelbySvg);
saveAsset('thomas-shelby/background.svg', birminghamBgSvg);

// Superman Henry Cavill
saveAsset('superman/henry-cavill/character.svg', supermanCavillSvg);
saveAsset('superman/henry-cavill/background.svg', metropolisBgSvg);
saveAsset('superman/character.svg', supermanCavillSvg);
saveAsset('superman/background.svg', metropolisBgSvg);

// Naruto Anime
saveAsset('naruto/anime/character.svg', narutoAnimeSvg);
saveAsset('naruto/anime/background.svg', konohaBgSvg);
saveAsset('naruto/character.svg', narutoAnimeSvg);
saveAsset('naruto/background.svg', konohaBgSvg);

// Goku Anime
saveAsset('goku/anime/character.svg', gokuAnimeSvg);
saveAsset('goku/anime/background.svg', metropolisBgSvg);
saveAsset('goku/character.svg', gokuAnimeSvg);
saveAsset('goku/background.svg', metropolisBgSvg);

console.log('Finished writing all rich portrayal assets!');
