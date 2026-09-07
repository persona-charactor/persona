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

// 1. IRON MAN - Robert Downey Jr.
const ironManRdjSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800" width="100%" height="100%">
  <defs>
    <radialGradient id="imRdjArcGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#ffffff" />
      <stop offset="25%" stop-color="#38bdf8" />
      <stop offset="65%" stop-color="#0284c7" stop-opacity="0.8" />
      <stop offset="100%" stop-color="#0284c7" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="imRdjAura" cx="50%" cy="40%" r="60%">
      <stop offset="0%" stop-color="#0284c7" stop-opacity="0.4" />
      <stop offset="40%" stop-color="#b91c1c" stop-opacity="0.2" />
      <stop offset="100%" stop-color="#030712" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="imRdjCrimson" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ef4444" />
      <stop offset="40%" stop-color="#b91c1c" />
      <stop offset="100%" stop-color="#7f1d1d" />
    </linearGradient>
    <linearGradient id="imRdjGold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fde047" />
      <stop offset="50%" stop-color="#eab308" />
      <stop offset="100%" stop-color="#a16207" />
    </linearGradient>
    <filter id="imRdjBloom" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="8" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  </defs>

  <!-- Ambient Holographic Arc Reactor Aura -->
  <circle cx="300" cy="400" r="280" fill="url(#imRdjAura)" />

  <!-- Nano-Tech Armored Shoulders & Torso -->
  <path d="M120 480 C140 370 200 360 240 360 L360 360 C400 360 460 370 480 480 L520 780 L80 780 Z" fill="url(#imRdjCrimson)" stroke="#450a0a" stroke-width="3" />

  <!-- Gold Pauldron Insets -->
  <path d="M130 450 C160 400 210 390 230 420 L210 520 C170 510 140 480 130 450 Z" fill="url(#imRdjGold)" stroke="#78350f" stroke-width="2" />
  <path d="M470 450 C440 400 390 390 370 420 L390 520 C430 510 460 480 470 450 Z" fill="url(#imRdjGold)" stroke="#78350f" stroke-width="2" />

  <!-- Sculpted Pectoral Armor Plating -->
  <polygon points="235,400 295,410 295,540 210,510" fill="url(#imRdjCrimson)" stroke="#991b1b" stroke-width="3" />
  <polygon points="365,400 305,410 305,540 390,510" fill="url(#imRdjCrimson)" stroke="#991b1b" stroke-width="3" />

  <!-- Central Chest Unibeam Arc Reactor -->
  <g filter="url(#imRdjBloom)">
    <polygon points="300,430 355,525 245,525" fill="#0f172a" stroke="#38bdf8" stroke-width="4" stroke-linejoin="round" />
    <polygon points="300,442 345,518 255,518" fill="url(#imRdjArcGlow)" />
    <circle cx="300" cy="490" r="18" fill="#ffffff" />
    <circle cx="300" cy="490" r="32" stroke="#38bdf8" stroke-width="3" fill="none" opacity="0.8" />
  </g>

  <!-- Neck Armor Ring -->
  <path d="M250 320 L240 370 C275 385 325 385 360 370 L350 320 Z" fill="url(#imRdjGold)" stroke="#78350f" stroke-width="2" />

  <!-- The Iron Man Mark Helmet -->
  <path d="M225 200 C225 110 375 110 375 200 C375 240 370 290 350 320 C325 335 275 335 250 320 C230 290 225 240 225 200 Z" fill="url(#imRdjCrimson)" stroke="#450a0a" stroke-width="3" />

  <!-- Iconic Gold Faceplate -->
  <path d="M245 175 L280 155 L320 155 L355 175 L362 235 L345 250 L345 295 L325 315 L275 315 L255 295 L255 250 L238 235 Z" fill="url(#imRdjGold)" stroke="#78350f" stroke-width="2.5" />

  <path d="M255 210 L300 225 L345 210" stroke="#78350f" stroke-width="2" fill="none" />
  <path d="M260 270 L280 280 L320 280 L340 270" stroke="#78350f" stroke-width="2" fill="none" />

  <!-- Glowing Cyan Slit Lenses -->
  <g filter="url(#imRdjBloom)">
    <polygon points="260,225 290,232 288,239 262,235" fill="#ffffff" stroke="#38bdf8" stroke-width="1.5" />
    <polygon points="340,225 310,232 312,239 338,235" fill="#ffffff" stroke="#38bdf8" stroke-width="1.5" />
  </g>
</svg>`;

// 2. JOHN WICK - Keanu Reeves
const johnWickKeanuSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 800" width="100%" height="100%">
  <defs>
    <radialGradient id="jwAura" cx="50%" cy="35%" r="60%">
      <stop offset="0%" stop-color="#f59e0b" stop-opacity="0.3" />
      <stop offset="50%" stop-color="#1e1b4b" stop-opacity="0.2" />
      <stop offset="100%" stop-color="#030712" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="jwSuit" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#18181b" />
      <stop offset="50%" stop-color="#09090b" />
      <stop offset="100%" stop-color="#020617" />
    </linearGradient>
  </defs>

  <!-- Ambient Continental Neon Amber Flare -->
  <circle cx="300" cy="350" r="280" fill="url(#jwAura)" />

  <!-- Black Tailored Continental Suit -->
  <path d="M120 780 C110 520 180 440 220 420 L380 420 C420 440 490 520 480 780 Z" fill="url(#jwSuit)" stroke="#27272a" stroke-width="2" />
  <!-- Crisp Black Dress Shirt & Tie -->
  <polygon points="275,420 300,460 325,420 300,430" fill="#27272a" />
  <polygon points="295,435 305,435 308,620 292,620" fill="#09090b" />

  <!-- Keanu Reeves Facial Structure -->
  <path d="M260 360 L260 425 C285 435 315 435 340 425 L340 360 Z" fill="#fed7aa" />
  <path d="M235 260 C230 340 260 375 300 375 C340 375 370 340 365 260 C365 220 350 210 300 210 C250 210 235 220 235 260 Z" fill="#fed7aa" />

  <!-- Trimmed Full Beard & Moustache (Keanu Reeves hallmark) -->
  <path d="M245 285 C250 360 280 375 300 375 C320 375 350 360 355 285 L345 320 L330 355 L300 365 L270 355 L255 320 Z" fill="#09090b" />
  <path d="M278 322 Q300 315 322 322 Q300 338 278 322 Z" fill="#09090b" />

  <!-- Intense Focused Dark Eyes -->
  <ellipse cx="268" cy="275" rx="10" ry="6" fill="#ffffff" />
  <circle cx="269" cy="275" r="4.5" fill="#451a03" />
  <circle cx="269" cy="275" r="2" fill="#09090b" />
  <path d="M255 265 L285 268" stroke="#18181b" stroke-width="4" stroke-linecap="round" />

  <ellipse cx="332" cy="275" rx="10" ry="6" fill="#ffffff" />
  <circle cx="331" cy="275" r="4.5" fill="#451a03" />
  <circle cx="331" cy="275" r="2" fill="#09090b" />
  <path d="M345 265 L315 268" stroke="#18181b" stroke-width="4" stroke-linecap="round" />

  <!-- Shoulder-Length Center-Parted Dark Hair -->
  <path d="M230 240 C220 150 270 120 300 120 C330 120 380 150 370 240 C385 320 385 400 360 440 L350 370 C360 300 355 230 330 210 Q300 230 270 210 C245 230 240 300 250 370 L240 440 C215 400 215 320 230 240 Z" fill="#09090b" />
</svg>`;

// Save Iron Man RDJ & John Wick Keanu
saveAsset('iron-man/rdj/character.svg', ironManRdjSvg);
saveAsset('iron-man/character.svg', ironManRdjSvg);
saveAsset('john-wick/keanu/character.svg', johnWickKeanuSvg);
saveAsset('john-wick/character.svg', johnWickKeanuSvg);

console.log('Saved Iron Man RDJ and John Wick Keanu assets!');
