import React from 'react';

interface ArtworkProps {
  className?: string;
  style?: React.CSSProperties;
  color?: string;
  glowColor?: string;
}

/**
 * High-fidelity, scalable vector silhouettes and insignias for each Persona character.
 * Rendered with subtle gradient fills, masks, and theme-reactive stroke colors.
 */
export const CharacterArtwork: React.FC<ArtworkProps & { id: string }> = ({
  id,
  className = '',
  style,
  color = 'currentColor'
}) => {
  switch (id) {
    case 'batman':
      return (
        <svg
          viewBox="0 0 400 240"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          style={style}
        >
          <defs>
            <linearGradient id="batGlow" x1="200" y1="0" x2="200" y2="240" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={color} stopOpacity="0.8" />
              <stop offset="100%" stopColor={color} stopOpacity="0.1" />
            </linearGradient>
            <filter id="batFilter" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {/* Bat Insignia Silhouette */}
          <path
            d="M200 65 L190 30 L175 48 C160 38 120 28 80 52 C40 76 25 125 15 145 C50 135 95 142 125 170 C145 150 170 148 185 160 C190 148 200 135 200 135 C200 135 210 148 215 160 C230 148 255 150 275 170 C305 142 350 135 385 145 C375 125 360 76 320 52 C280 28 240 38 225 48 L210 30 Z"
            fill="url(#batGlow)"
            stroke={color}
            strokeWidth="2.5"
            strokeLinejoin="round"
            filter="url(#batFilter)"
          />
          {/* Gotham City Skyline in negative space */}
          <path
            d="M40 220 L40 185 L60 185 L60 170 L75 170 L75 195 L95 195 L95 160 L115 160 L115 175 L135 175 L135 150 L145 145 L155 150 L155 200 L180 200 L180 140 L195 140 L195 125 L205 125 L205 140 L220 140 L220 200 L245 200 L245 150 L255 145 L265 150 L265 175 L285 175 L285 160 L305 160 L305 195 L325 195 L325 170 L340 170 L340 185 L360 185 L360 220 Z"
            fill={color}
            fillOpacity="0.15"
          />
        </svg>
      );

    case 'iron-man':
      return (
        <svg
          viewBox="0 0 300 300"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          style={style}
        >
          <defs>
            <radialGradient id="arcGlow" cx="150" cy="150" r="140" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={color} stopOpacity="0.9" />
              <stop offset="40%" stopColor={color} stopOpacity="0.4" />
              <stop offset="100%" stopColor={color} stopOpacity="0" />
            </radialGradient>
          </defs>
          {/* Outer Arc Reactor Ring */}
          <circle cx="150" cy="150" r="120" stroke={color} strokeWidth="3" strokeOpacity="0.5" strokeDasharray="12 6" />
          <circle cx="150" cy="150" r="100" stroke={color} strokeWidth="2" strokeOpacity="0.8" />
          {/* 10 Power Core Nodes */}
          {[...Array(10)].map((_, i) => {
            const angle = (i * 36 * Math.PI) / 180;
            const x1 = 150 + Math.cos(angle) * 75;
            const y1 = 150 + Math.sin(angle) * 75;
            const x2 = 150 + Math.cos(angle) * 98;
            const y2 = 150 + Math.sin(angle) * 98;
            return (
              <g key={i}>
                <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth="4" strokeLinecap="round" strokeOpacity="0.9" />
                <circle cx={x2} cy={y2} r="3" fill={color} />
              </g>
            );
          })}
          {/* Inner Energy Triangle */}
          <polygon
            points="150,90 202,180 98,180"
            stroke={color}
            strokeWidth="3.5"
            fill="url(#arcGlow)"
            strokeLinejoin="round"
          />
          <circle cx="150" cy="150" r="22" fill={color} fillOpacity="0.85" />
          <circle cx="150" cy="150" r="10" fill="#fff" fillOpacity="0.95" />
        </svg>
      );

    case 'tony-stark':
      return (
        <svg
          viewBox="0 0 320 320"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          style={style}
        >
          {/* Stark Industries Circuit HUD */}
          <circle cx="160" cy="160" r="140" stroke={color} strokeWidth="1.5" strokeOpacity="0.3" strokeDasharray="4 8" />
          <polygon points="160,30 270,95 270,225 160,290 50,225 50,95" stroke={color} strokeWidth="2" strokeOpacity="0.6" />
          <polygon points="160,55 245,105 245,215 160,265 75,215 75,105" stroke={color} strokeWidth="1" strokeOpacity="0.4" strokeDasharray="10 5" />
          <circle cx="160" cy="160" r="45" stroke={color} strokeWidth="2.5" />
          <line x1="20" y1="160" x2="300" y2="160" stroke={color} strokeWidth="1" strokeOpacity="0.3" strokeDasharray="6 6" />
          <line x1="160" y1="20" x2="160" y2="300" stroke={color} strokeWidth="1" strokeOpacity="0.3" strokeDasharray="6 6" />
          <text x="160" y="165" fill={color} fontSize="11" fontFamily="monospace" textAnchor="middle" letterSpacing="3" fontWeight="bold">
            STARK-OS
          </text>
        </svg>
      );

    case 'spider-man':
      return (
        <svg
          viewBox="0 0 320 320"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          style={style}
        >
          {/* Spider Web Matrix & Emblem */}
          <circle cx="160" cy="160" r="130" stroke={color} strokeWidth="1" strokeOpacity="0.25" />
          <circle cx="160" cy="160" r="90" stroke={color} strokeWidth="1" strokeOpacity="0.35" />
          <circle cx="160" cy="160" r="50" stroke={color} strokeWidth="1.5" strokeOpacity="0.45" />
          {[...Array(8)].map((_, i) => {
            const angle = (i * 45 * Math.PI) / 180;
            return (
              <line
                key={i}
                x1="160"
                y1="160"
                x2={160 + Math.cos(angle) * 140}
                y2={160 + Math.sin(angle) * 140}
                stroke={color}
                strokeWidth="1.5"
                strokeOpacity="0.4"
              />
            );
          })}
          {/* Central Stylized Spider Emblem */}
          <path
            d="M160 115 L152 145 L145 155 C145 175 152 195 160 205 C168 195 175 175 175 155 L168 145 Z"
            fill={color}
            stroke={color}
            strokeWidth="2"
          />
          {/* Upper Legs */}
          <path d="M152 140 L125 110 L100 130" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M168 140 L195 110 L220 130" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M150 150 L115 135 L90 165" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M170 150 L205 135 L230 165" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          {/* Lower Legs */}
          <path d="M150 165 L118 185 L95 215" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M170 165 L202 185 L225 215" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M152 175 L130 205 L110 240" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M168 175 L190 205 L210 240" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'superman':
      return (
        <svg
          viewBox="0 0 320 280"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          style={style}
        >
          {/* Kryptonian Diamond Shield */}
          <polygon
            points="160,25 285,75 240,240 160,270 80,240 35,75"
            stroke={color}
            strokeWidth="4"
            fill={color}
            fillOpacity="0.08"
            strokeLinejoin="round"
          />
          <polygon
            points="160,42 265,85 228,225 160,250 92,225 55,85"
            stroke={color}
            strokeWidth="2"
            strokeOpacity="0.4"
            strokeLinejoin="round"
          />
          {/* Hope Glyph S-Curve */}
          <path
            d="M215 95 C200 80 175 75 155 75 C120 75 95 95 95 125 C95 165 145 165 165 180 C185 195 185 215 165 225 C145 235 120 230 105 215 M105 105 L225 105 M160 75 L160 95"
            stroke={color}
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'sherlock':
      return (
        <svg
          viewBox="0 0 300 300"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          style={style}
        >
          {/* Magnifying Glass & Baker St Dial */}
          <circle cx="140" cy="130" r="85" stroke={color} strokeWidth="4" strokeOpacity="0.75" />
          <circle cx="140" cy="130" r="70" stroke={color} strokeWidth="1.5" strokeOpacity="0.35" strokeDasharray="6 6" />
          <line x1="200" y1="190" x2="265" y2="255" stroke={color} strokeWidth="8" strokeLinecap="round" />
          {/* 221B London Coordinates Compass */}
          <line x1="140" y1="55" x2="140" y2="205" stroke={color} strokeWidth="1" strokeOpacity="0.3" />
          <line x1="65" y1="130" x2="215" y2="130" stroke={color} strokeWidth="1" strokeOpacity="0.3" />
          <text x="140" y="135" fill={color} fontSize="14" fontFamily="serif" textAnchor="middle" fontWeight="bold">
            221B
          </text>
        </svg>
      );

    case 'thomas-shelby':
      return (
        <svg
          viewBox="0 0 320 280"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          style={style}
        >
          {/* Peaky Blinders Newsboy Cap Silhouette & Foundry Gears */}
          <path
            d="M60 170 C60 120 110 80 180 80 C240 80 275 105 285 130 C270 145 240 155 190 155 C120 155 70 165 60 170 Z"
            fill={color}
            fillOpacity="0.2"
            stroke={color}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Razor Visor Line */}
          <path d="M45 175 Q160 155 280 170" stroke={color} strokeWidth="4" strokeLinecap="round" />
          <circle cx="180" cy="80" r="6" fill={color} />
          {/* Birmingham Industrial Foundry Lines */}
          <line x1="40" y1="230" x2="280" y2="230" stroke={color} strokeWidth="1.5" strokeOpacity="0.4" />
          <line x1="80" y1="210" x2="240" y2="210" stroke={color} strokeWidth="1" strokeOpacity="0.25" strokeDasharray="8 4" />
          <text x="160" y="255" fill={color} fontSize="9" fontFamily="monospace" textAnchor="middle" letterSpacing="4">
            SMALL HEATH • BIRMINGHAM
          </text>
        </svg>
      );

    case 'john-wick':
      return (
        <svg
          viewBox="0 0 300 300"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          style={style}
        >
          {/* Continental Assassin Gold Coin & Tactical Reticle */}
          <circle cx="150" cy="150" r="110" stroke={color} strokeWidth="3" strokeOpacity="0.6" />
          <circle cx="150" cy="150" r="95" stroke={color} strokeWidth="1.5" strokeOpacity="0.35" strokeDasharray="8 4" />
          <circle cx="150" cy="150" r="45" stroke={color} strokeWidth="2" strokeOpacity="0.8" />
          {/* Precision Crosshairs */}
          <line x1="20" y1="150" x2="90" y2="150" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="210" y1="150" x2="280" y2="150" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="150" y1="20" x2="150" y2="90" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="150" y1="210" x2="150" y2="280" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="150" cy="150" r="4" fill={color} />
          <text x="150" y="154" fill={color} fontSize="8" fontFamily="serif" textAnchor="middle" letterSpacing="2" fontWeight="bold">
            EXCOMMUNICADO
          </text>
        </svg>
      );

    case 'naruto':
      return (
        <svg
          viewBox="0 0 300 300"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          style={style}
        >
          {/* Leaf Village Shinobi Headband Crest */}
          <rect x="50" y="110" width="200" height="80" rx="16" stroke={color} strokeWidth="3" strokeOpacity="0.6" />
          <circle cx="65" cy="150" r="3" fill={color} />
          <circle cx="235" cy="150" r="3" fill={color} />
          {/* Konoha Spiral with Leaf Tip */}
          <path
            d="M150 150 C140 145 135 155 140 162 C148 172 165 168 168 150 C172 130 145 125 130 135 C115 147 118 175 140 185 C170 198 195 165 185 138 C175 110 135 110 115 130 L95 110"
            stroke={color}
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Chakra Energy Wave Rings */}
          <circle cx="150" cy="150" r="125" stroke={color} strokeWidth="1" strokeOpacity="0.25" strokeDasharray="10 8" />
        </svg>
      );

    case 'goku':
      return (
        <svg
          viewBox="0 0 300 300"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          style={style}
        >
          {/* Kame Kanji Circle & Saiyan Aura */}
          <circle cx="150" cy="150" r="115" stroke={color} strokeWidth="4" strokeOpacity="0.8" />
          <circle cx="150" cy="150" r="95" stroke={color} strokeWidth="1.5" strokeOpacity="0.3" strokeDasharray="6 6" />
          {/* Stylized Turtle 'Kame' Kanji strokes */}
          <line x1="100" y1="105" x2="200" y2="105" stroke={color} strokeWidth="5" strokeLinecap="round" />
          <line x1="150" y1="105" x2="150" y2="195" stroke={color} strokeWidth="5" strokeLinecap="round" />
          <line x1="110" y1="145" x2="190" y2="145" stroke={color} strokeWidth="4" strokeLinecap="round" />
          <path d="M115 170 L145 195 L185 170" stroke={color} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          {/* Solar Star Radiance */}
          {[...Array(12)].map((_, i) => {
            const angle = (i * 30 * Math.PI) / 180;
            return (
              <line
                key={i}
                x1={150 + Math.cos(angle) * 122}
                y1={150 + Math.sin(angle) * 122}
                x2={150 + Math.cos(angle) * 135}
                y2={150 + Math.sin(angle) * 135}
                stroke={color}
                strokeWidth="2"
                strokeOpacity="0.4"
                strokeLinecap="round"
              />
            );
          })}
        </svg>
      );

    case 'vigilante':
      return (
        <svg
          viewBox="0 0 300 300"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          style={style}
        >
          {/* Tactical Nocturnal Visor & Reticle */}
          <circle cx="150" cy="150" r="120" stroke={color} strokeWidth="2" strokeOpacity="0.4" strokeDasharray="8 6" />
          <circle cx="150" cy="150" r="80" stroke={color} strokeWidth="2" strokeOpacity="0.7" />
          <polygon points="150,85 205,175 95,175" stroke={color} strokeWidth="3" strokeLinejoin="round" />
          <line x1="150" y1="40" x2="150" y2="260" stroke={color} strokeWidth="1" strokeOpacity="0.3" strokeDasharray="4 4" />
          <line x1="40" y1="150" x2="260" y2="150" stroke={color} strokeWidth="1" strokeOpacity="0.3" strokeDasharray="4 4" />
          <circle cx="150" cy="150" r="8" fill={color} />
        </svg>
      );

    case 'stoic':
      return (
        <svg
          viewBox="0 0 300 300"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          style={style}
        >
          {/* Classical Roman Temple Pillar & Laurel Wreath */}
          <circle cx="150" cy="150" r="115" stroke={color} strokeWidth="2" strokeOpacity="0.35" />
          {/* Pillar Pedestal */}
          <line x1="85" y1="80" x2="215" y2="80" stroke={color} strokeWidth="4" strokeLinecap="round" />
          <line x1="95" y1="92" x2="205" y2="92" stroke={color} strokeWidth="2.5" />
          {/* Vertical Flutes */}
          <line x1="110" y1="92" x2="110" y2="205" stroke={color} strokeWidth="3" />
          <line x1="135" y1="92" x2="135" y2="205" stroke={color} strokeWidth="3" />
          <line x1="165" y1="92" x2="165" y2="205" stroke={color} strokeWidth="3" />
          <line x1="190" y1="92" x2="190" y2="205" stroke={color} strokeWidth="3" />
          {/* Base */}
          <line x1="95" y1="205" x2="205" y2="205" stroke={color} strokeWidth="2.5" />
          <line x1="80" y1="217" x2="220" y2="217" stroke={color} strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'strategist':
      return (
        <svg
          viewBox="0 0 300 300"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          style={style}
        >
          {/* Tactical Chessboard Hexagonal Nexus */}
          <polygon points="150,35 250,92 250,208 150,265 50,208 50,92" stroke={color} strokeWidth="2.5" strokeOpacity="0.7" />
          <line x1="150" y1="35" x2="150" y2="265" stroke={color} strokeWidth="1" strokeOpacity="0.3" />
          <line x1="50" y1="92" x2="250" y2="208" stroke={color} strokeWidth="1" strokeOpacity="0.3" />
          <line x1="50" y1="208" x2="250" y2="92" stroke={color} strokeWidth="1" strokeOpacity="0.3" />
          {/* Crown Sovereign Node */}
          <circle cx="150" cy="150" r="28" stroke={color} strokeWidth="2.5" fill={color} fillOpacity="0.1" />
          <circle cx="150" cy="150" r="10" fill={color} />
        </svg>
      );

    case 'ronin':
      return (
        <svg
          viewBox="0 0 300 300"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          style={style}
        >
          {/* Enso Brush Circle & Crossed Katanas */}
          <circle cx="150" cy="150" r="110" stroke={color} strokeWidth="4" strokeOpacity="0.7" strokeDasharray="140 30 180 20" />
          <line x1="70" y1="230" x2="230" y2="70" stroke={color} strokeWidth="3" strokeLinecap="round" />
          <line x1="70" y1="70" x2="230" y2="230" stroke={color} strokeWidth="3" strokeLinecap="round" />
          <circle cx="150" cy="150" r="15" fill={color} fillOpacity="0.2" stroke={color} strokeWidth="2" />
        </svg>
      );

    case 'steve-rogers':
      return (
        <svg viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
          {/* Captain America Vibranium Shield */}
          <circle cx="150" cy="150" r="120" stroke={color} strokeWidth="6" strokeOpacity="0.9" />
          <circle cx="150" cy="150" r="95" stroke={color} strokeWidth="6" strokeOpacity="0.6" />
          <circle cx="150" cy="150" r="70" stroke={color} strokeWidth="6" strokeOpacity="0.9" />
          <circle cx="150" cy="150" r="45" fill={color} fillOpacity="0.25" stroke={color} strokeWidth="3" />
          <polygon points="150,115 158,138 182,138 163,152 170,175 150,160 130,175 137,152 118,138 142,138" fill={color} />
        </svg>
      );

    case 'walter-white':
      return (
        <svg viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
          {/* Heisenberg Chemistry Flask & Molecular Grid */}
          <circle cx="150" cy="150" r="115" stroke={color} strokeWidth="2" strokeOpacity="0.3" strokeDasharray="6 4" />
          <line x1="130" y1="50" x2="170" y2="50" stroke={color} strokeWidth="6" strokeLinecap="round" />
          <line x1="138" y1="50" x2="138" y2="120" stroke={color} strokeWidth="4" />
          <line x1="162" y1="50" x2="162" y2="120" stroke={color} strokeWidth="4" />
          <path d="M138 120 L75 235 Q70 245 85 245 L215 245 Q230 245 225 235 L162 120" stroke={color} strokeWidth="4" strokeLinejoin="round" />
          <line x1="90" y1="215" x2="210" y2="215" stroke={color} strokeWidth="3" strokeOpacity="0.6" />
          <circle cx="130" cy="190" r="7" fill={color} fillOpacity="0.8" />
          <circle cx="165" cy="175" r="5" fill={color} fillOpacity="0.8" />
        </svg>
      );

    case 'tyler-durden':
      return (
        <svg viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
          {/* Fight Club Soap & Raw Primal Star */}
          <rect x="75" y="105" width="150" height="90" rx="14" stroke={color} strokeWidth="5" strokeOpacity="0.85" />
          <circle cx="150" cy="150" r="28" stroke={color} strokeWidth="3" strokeOpacity="0.6" />
          <path d="M150 70 L150 230 M70 150 L230 150" stroke={color} strokeWidth="2" strokeOpacity="0.3" strokeDasharray="4 4" />
          <line x1="95" y1="125" x2="205" y2="125" stroke={color} strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'michael-corleone':
      return (
        <svg viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
          {/* Godfather Marionette Strings & Crown */}
          <line x1="80" y1="65" x2="220" y2="65" stroke={color} strokeWidth="5" strokeLinecap="round" />
          <line x1="150" y1="65" x2="150" y2="105" stroke={color} strokeWidth="3" />
          <line x1="100" y1="65" x2="115" y2="160" stroke={color} strokeWidth="2" strokeOpacity="0.6" strokeDasharray="4 3" />
          <line x1="200" y1="65" x2="185" y2="160" stroke={color} strokeWidth="2" strokeOpacity="0.6" strokeDasharray="4 3" />
          <polygon points="110,210 130,140 150,170 170,140 190,210" stroke={color} strokeWidth="4" fill={color} fillOpacity="0.2" />
          <line x1="105" y1="220" x2="195" y2="220" stroke={color} strokeWidth="5" strokeLinecap="round" />
        </svg>
      );

    case 'rust-cohle':
      return (
        <svg viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
          {/* True Detective Spiral & Crosshairs */}
          <circle cx="150" cy="150" r="110" stroke={color} strokeWidth="2" strokeOpacity="0.3" />
          <line x1="150" y1="30" x2="150" y2="270" stroke={color} strokeWidth="2" strokeOpacity="0.5" strokeDasharray="5 5" />
          <line x1="30" y1="150" x2="270" y2="150" stroke={color} strokeWidth="2" strokeOpacity="0.5" strokeDasharray="5 5" />
          <path d="M150 150 A15 15 0 0 1 165 150 A30 30 0 0 1 135 150 A45 45 0 0 1 180 150 A60 60 0 0 1 120 150 A75 75 0 0 1 195 150" stroke={color} strokeWidth="3.5" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'arthur-morgan':
      return (
        <svg viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
          {/* Cowboy Hat & Western Compass Rose */}
          <circle cx="150" cy="150" r="110" stroke={color} strokeWidth="2" strokeOpacity="0.4" />
          <ellipse cx="150" cy="180" rx="90" ry="24" stroke={color} strokeWidth="4" />
          <path d="M100 180 Q105 105 150 105 Q195 105 200 180" stroke={color} strokeWidth="4" fill={color} fillOpacity="0.15" />
          <polygon points="150,55 158,105 150,115 142,105" fill={color} />
          <polygon points="150,245 158,195 150,185 142,195" fill={color} />
        </svg>
      );

    case 'geralt':
      return (
        <svg viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
          {/* Witcher Wolf School Medallion */}
          <circle cx="150" cy="150" r="115" stroke={color} strokeWidth="3" strokeOpacity="0.5" strokeDasharray="12 4" />
          <polygon points="150,75 190,135 220,165 195,185 195,225 150,205 105,225 105,185 80,165 110,135" stroke={color} strokeWidth="4" fill={color} fillOpacity="0.2" strokeLinejoin="round" />
          <line x1="130" y1="145" x2="145" y2="155" stroke={color} strokeWidth="3" />
          <line x1="170" y1="145" x2="155" y2="155" stroke={color} strokeWidth="3" />
          <polygon points="150,165 145,180 155,180" fill={color} />
        </svg>
      );

    case 'guts':
      return (
        <svg viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
          {/* Dragon Slayer Greatsword & Brand of Sacrifice */}
          <circle cx="150" cy="150" r="115" stroke={color} strokeWidth="3" strokeOpacity="0.4" />
          {/* Colossal Blade */}
          <line x1="150" y1="35" x2="150" y2="220" stroke={color} strokeWidth="12" strokeLinecap="round" />
          <polygon points="138,40 162,40 158,215 142,215" fill={color} fillOpacity="0.35" />
          <line x1="110" y1="210" x2="190" y2="210" stroke={color} strokeWidth="8" strokeLinecap="round" />
          <line x1="150" y1="210" x2="150" y2="265" stroke={color} strokeWidth="6" strokeLinecap="round" />
          <circle cx="150" cy="270" r="6" fill={color} />
        </svg>
      );

    case 'thorfinn':
      return (
        <svg viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
          {/* Wheat Stalk & Circle of Peace */}
          <circle cx="150" cy="150" r="110" stroke={color} strokeWidth="3" strokeOpacity="0.6" strokeDasharray="14 6" />
          <line x1="150" y1="60" x2="150" y2="240" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
          {[70, 95, 120, 145, 170].map((y, i) => (
            <g key={i}>
              <path d={`M150 ${y} Q175 ${y - 15} 185 ${y - 5} Q170 ${y + 5} 150 ${y}`} fill={color} fillOpacity="0.7" />
              <path d={`M150 ${y + 12} Q125 ${y - 3} 115 ${y + 7} Q130 ${y + 17} 150 ${y + 12}`} fill={color} fillOpacity="0.7" />
            </g>
          ))}
        </svg>
      );

    case 'eren-yeager':
      return (
        <svg viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
          {/* Wings of Freedom Shield */}
          <polygon points="150,45 235,80 215,225 150,265 85,225 65,80" stroke={color} strokeWidth="4" strokeOpacity="0.8" fill={color} fillOpacity="0.1" />
          <path d="M150 70 C120 95 95 130 105 185 C120 160 135 155 150 170 C165 155 180 160 195 185 C205 130 180 95 150 70 Z" fill={color} fillOpacity="0.6" stroke={color} strokeWidth="2" />
        </svg>
      );

    case 'levi-ackerman':
      return (
        <svg viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
          {/* Crossed Ultrahard Steel Blades */}
          <circle cx="150" cy="150" r="110" stroke={color} strokeWidth="3" strokeOpacity="0.4" />
          <line x1="65" y1="235" x2="235" y2="65" stroke={color} strokeWidth="5" strokeLinecap="round" />
          <line x1="65" y1="65" x2="235" y2="235" stroke={color} strokeWidth="5" strokeLinecap="round" />
          <line x1="65" y1="235" x2="85" y2="245" stroke={color} strokeWidth="8" strokeLinecap="round" />
          <line x1="235" y1="235" x2="215" y2="245" stroke={color} strokeWidth="8" strokeLinecap="round" />
        </svg>
      );

    case 'itachi':
      return (
        <svg viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
          {/* Mangekyo Sharingan Pinwheel */}
          <circle cx="150" cy="150" r="110" stroke={color} strokeWidth="4" strokeOpacity="0.8" />
          <circle cx="150" cy="150" r="30" fill={color} fillOpacity="0.3" stroke={color} strokeWidth="3" />
          <circle cx="150" cy="150" r="10" fill={color} />
          {/* Three Pinwheel Curved Blades */}
          {[0, 120, 240].map((deg) => (
            <path key={deg} d="M150 150 C180 120 210 100 240 120 C230 160 190 160 150 150 Z" fill={color} fillOpacity="0.75" transform={`rotate(${deg} 150 150)`} />
          ))}
        </svg>
      );

    case 'sasuke':
      return (
        <svg viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
          {/* Six-Tomoe Rinnegan & Chidori Lightning */}
          <circle cx="150" cy="150" r="115" stroke={color} strokeWidth="2.5" strokeOpacity="0.5" />
          <circle cx="150" cy="150" r="80" stroke={color} strokeWidth="2.5" strokeOpacity="0.7" />
          <circle cx="150" cy="150" r="45" stroke={color} strokeWidth="2.5" strokeOpacity="0.9" />
          <circle cx="150" cy="150" r="12" fill={color} />
          {/* Tomoe Nodes */}
          {[0, 60, 120, 180, 240, 300].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const x = 150 + Math.cos(rad) * 80;
            const y = 150 + Math.sin(rad) * 80;
            return <circle key={deg} cx={x} cy={y} r="5" fill={color} />;
          })}
        </svg>
      );

    case 'lelouch':
      return (
        <svg viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
          {/* Geass Eye Winged Bird Sigil */}
          <circle cx="150" cy="150" r="110" stroke={color} strokeWidth="2.5" strokeOpacity="0.4" />
          <path d="M150 80 C130 110 80 130 60 120 C80 150 120 180 150 220 C180 180 220 150 240 120 C220 130 170 110 150 80 Z" stroke={color} strokeWidth="4" fill={color} fillOpacity="0.3" strokeLinejoin="round" />
          <circle cx="150" cy="150" r="14" fill={color} />
        </svg>
      );

    case 'light-yagami':
      return (
        <svg viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
          {/* Death Note Book & Gothic Cross */}
          <rect x="75" y="60" width="150" height="180" rx="8" stroke={color} strokeWidth="4" fill={color} fillOpacity="0.1" />
          <line x1="100" y1="60" x2="100" y2="240" stroke={color} strokeWidth="3" />
          <line x1="125" y1="130" x2="195" y2="130" stroke={color} strokeWidth="4" strokeLinecap="round" />
          <line x1="125" y1="160" x2="185" y2="160" stroke={color} strokeWidth="3" strokeLinecap="round" />
          <line x1="125" y1="185" x2="175" y2="185" stroke={color} strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'spike-spiegel':
      return (
        <svg viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
          {/* Swordfish II Spaceship & Jazz Moon */}
          <circle cx="150" cy="150" r="110" stroke={color} strokeWidth="2" strokeOpacity="0.4" strokeDasharray="8 6" />
          <polygon points="150,60 165,150 230,170 165,180 150,240 135,180 70,170 135,150" stroke={color} strokeWidth="3.5" fill={color} fillOpacity="0.25" strokeLinejoin="round" />
          <circle cx="150" cy="150" r="12" fill={color} />
        </svg>
      );

    case 'musashi':
      return (
        <svg viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
          {/* Enso Calligraphy Circle & Dual Swords */}
          <circle cx="150" cy="150" r="105" stroke={color} strokeWidth="6" strokeOpacity="0.8" strokeDasharray="160 30 140 20" />
          <line x1="80" y1="220" x2="220" y2="80" stroke={color} strokeWidth="4" strokeLinecap="round" />
          <line x1="95" y1="190" x2="190" y2="95" stroke={color} strokeWidth="3" strokeLinecap="round" />
          <circle cx="150" cy="150" r="8" fill={color} />
        </svg>
      );

    case 'gojo':
      return (
        <svg viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
          {/* Six Eyes Infinite Void Concentric Spheres */}
          <circle cx="150" cy="150" r="120" stroke={color} strokeWidth="2" strokeOpacity="0.4" />
          <circle cx="150" cy="150" r="95" stroke={color} strokeWidth="3" strokeOpacity="0.6" strokeDasharray="12 4" />
          <circle cx="150" cy="150" r="70" stroke={color} strokeWidth="4" strokeOpacity="0.8" />
          <circle cx="150" cy="150" r="45" stroke={color} strokeWidth="5" strokeOpacity="0.95" />
          <circle cx="150" cy="150" r="20" fill={color} />
        </svg>
      );

    case 'vegeta':
      return (
        <svg viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={style}>
          {/* Royal Saiyan Crest & Aura */}
          <circle cx="150" cy="150" r="115" stroke={color} strokeWidth="3" strokeOpacity="0.5" strokeDasharray="18 6" />
          <path d="M150 65 L175 125 L235 125 L185 165 L205 225 L150 185 L95 225 L115 165 L65 125 L125 125 Z" stroke={color} strokeWidth="4" fill={color} fillOpacity="0.25" strokeLinejoin="round" />
          <circle cx="150" cy="150" r="22" stroke={color} strokeWidth="3" fill={color} fillOpacity="0.4" />
        </svg>
      );

    default:
      return (
        <svg
          viewBox="0 0 200 200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          style={style}
        >
          <circle cx="100" cy="100" r="70" stroke={color} strokeWidth="2" strokeOpacity="0.4" />
          <polygon points="100,50 140,140 60,140" stroke={color} strokeWidth="2" strokeLinejoin="round" />
        </svg>
      );
  }
};
