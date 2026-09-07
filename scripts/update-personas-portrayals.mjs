import fs from 'fs';
import path from 'path';

const filePath = path.resolve('src', 'features', 'persona', 'data', 'builtInPersonas.ts');
let content = fs.readFileSync(filePath, 'utf8');

const portrayalsMap = {
  batman: [
    {
      id: 'robert-pattinson',
      name: 'The Batman',
      actor: 'Robert Pattinson',
      tagline: 'Vengeance & Detective Precision',
      year: '2022',
      mainImage: 'characters/batman/pattinson/character.svg',
      backgroundImage: 'characters/batman/pattinson/background.svg',
      objectPosition: 'center 15%'
    },
    {
      id: 'christian-bale',
      name: 'The Dark Knight',
      actor: 'Christian Bale',
      tagline: 'The Caped Crusader of Gotham',
      year: '2008',
      mainImage: 'characters/batman/bale/character.svg',
      backgroundImage: 'characters/batman/bale/background.svg',
      objectPosition: 'center 15%'
    }
  ],
  superman: [
    {
      id: 'henry-cavill',
      name: 'Man of Steel',
      actor: 'Henry Cavill',
      tagline: 'Beacon of Hope & Unshakable Strength',
      year: '2013',
      mainImage: 'characters/superman/henry-cavill/character.svg',
      backgroundImage: 'characters/superman/henry-cavill/background.svg',
      objectPosition: 'center 20%'
    }
  ],
  'thomas-shelby': [
    {
      id: 'cillian-murphy',
      name: 'Peaky Blinders Leader',
      actor: 'Cillian Murphy',
      tagline: 'Unrelenting Ambition & Cold Calculation',
      year: '1919-1934',
      mainImage: 'characters/thomas-shelby/cillian-murphy/character.svg',
      backgroundImage: 'characters/thomas-shelby/cillian-murphy/background.svg',
      objectPosition: 'center 20%'
    }
  ],
  naruto: [
    {
      id: 'naruto-anime',
      name: 'Naruto Uzumaki',
      actor: 'Anime (Masashi Kishimoto)',
      tagline: 'The Seventh Hokage & Hero of the Hidden Leaf',
      mainImage: 'characters/naruto/anime/character.svg',
      backgroundImage: 'characters/naruto/anime/background.svg',
      objectPosition: 'center 25%'
    }
  ],
  goku: [
    {
      id: 'goku-anime',
      name: 'Son Goku (Super Saiyan)',
      actor: 'Anime (Akira Toriyama)',
      tagline: 'Apex Martial Artist & Universe Protector',
      mainImage: 'characters/goku/anime/character.svg',
      backgroundImage: 'characters/goku/anime/background.svg',
      objectPosition: 'center 20%'
    }
  ],
  'iron-man': [
    {
      id: 'rdj',
      name: 'Mark LXXXV',
      actor: 'Robert Downey Jr.',
      tagline: 'The Armored Avenger & Visionary Futurist',
      mainImage: 'characters/iron-man/rdj/character.svg',
      backgroundImage: 'characters/iron-man/background.svg',
      objectPosition: 'center 20%'
    }
  ],
  'john-wick': [
    {
      id: 'keanu',
      name: 'The Baba Yaga',
      actor: 'Keanu Reeves',
      tagline: 'Man of Focus, Commitment & Sheer Will',
      mainImage: 'characters/john-wick/keanu/character.svg',
      backgroundImage: 'characters/john-wick/background.svg',
      objectPosition: 'center 20%'
    }
  ]
};

for (const [id, portrayals] of Object.entries(portrayalsMap)) {
  const marker = `id: '${id}'`;
  const idx = content.indexOf(marker);
  if (idx === -1) continue;

  const artworkMarker = 'artwork: {';
  const artworkIdx = content.indexOf(artworkMarker, idx);
  if (artworkIdx === -1) continue;

  // Check if portrayals already injected
  const nextClosing = content.indexOf('avatarIcon:', idx);
  const snippet = content.slice(artworkIdx, nextClosing);
  if (snippet.includes('portrayals:')) continue;

  const portrayalsJson = JSON.stringify(portrayals, null, 6).replace(/"([^"]+)":/g, '$1:');
  const insertStr = `portrayals: ${portrayalsJson},\n    activePortrayalId: '${portrayals[0].id}',\n    `;

  content = content.slice(0, nextClosing) + insertStr + content.slice(nextClosing);
  console.log(`Injected portrayals for ${id}`);
}

fs.writeFileSync(filePath, content, 'utf8');
console.log('builtInPersonas.ts updated with portrayals!');
