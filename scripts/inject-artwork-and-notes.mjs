import fs from 'fs';
import path from 'path';

const filePath = path.resolve('src', 'features', 'persona', 'data', 'builtInPersonas.ts');
let content = fs.readFileSync(filePath, 'utf8');

const personaConfigs = {
  batman: {
    objectPosition: 'center 15%',
    notes: [
      { title: 'MISSION', content: 'Prepare before you act.', type: 'mission', rotation: -2.5 },
      { title: 'REMEMBER', content: 'Discipline over impulse.', type: 'reminder', rotation: 1.8 },
      { title: 'FOCUS', content: 'Use the night wisely.', type: 'focus', rotation: -1.2 }
    ]
  },
  'iron-man': {
    objectPosition: 'center 20%',
    notes: [
      { title: 'MISSION', content: 'Upgrade core systems before entering the arena.', type: 'mission', rotation: 2.2 },
      { title: 'REMEMBER', content: 'Run before you can walk.', type: 'reminder', rotation: -1.5 },
      { title: 'THOUGHT', content: 'Every failure is telemetry for the next breakthrough.', type: 'thought', rotation: 1.2 }
    ]
  },
  'tony-stark': {
    objectPosition: 'center 20%',
    notes: [
      { title: 'PROTOTYPE', content: 'Build fast, test aggressively.', type: 'idea', rotation: -2 },
      { title: 'INSIGHT', content: 'The best part of engineering is the craft.', type: 'thought', rotation: 2.4 },
      { title: 'PRIORITY', content: 'Automate the secondary, master the core.', type: 'focus', rotation: -1 }
    ]
  },
  'spider-man': {
    objectPosition: 'center 25%',
    notes: [
      { title: 'REMEMBER', content: 'With great power comes great responsibility.', type: 'reminder', rotation: -2.8 },
      { title: 'MISSION', content: 'Look out for the everyday people.', type: 'mission', rotation: 1.5 },
      { title: 'SPIRIT', content: 'No matter how many times you get hit, you get back up.', type: 'thought', rotation: -1.4 }
    ]
  },
  superman: {
    objectPosition: 'center 20%',
    notes: [
      { title: 'HOPE', content: 'Stand as a beacon for what is best in humanity.', type: 'thought', rotation: 1.8 },
      { title: 'DISCIPLINE', content: 'True strength is exercising restraint.', type: 'reminder', rotation: -2.2 },
      { title: 'MISSION', content: 'Protect those who cannot protect themselves.', type: 'mission', rotation: 1.1 }
    ]
  },
  sherlock: {
    objectPosition: 'center 20%',
    notes: [
      { title: 'OBSERVE', content: 'You see, but you do not observe.', type: 'thought', rotation: -2.5 },
      { title: 'DEDUCTION', content: 'Eliminate the impossible; whatever remains must be the truth.', type: 'idea', rotation: 1.7 },
      { title: 'DIRECTIVE', content: 'It is a capital mistake to theorize before having data.', type: 'focus', rotation: -1.5 }
    ]
  },
  'thomas-shelby': {
    objectPosition: 'center 20%',
    notes: [
      { title: 'OPERATION', content: 'In the bleak midwinter, keep your counsel cold.', type: 'mission', rotation: 2.5 },
      { title: 'RESOLVE', content: 'Those who want to conquer must endure.', type: 'reminder', rotation: -1.8 },
      { title: 'STRATEGY', content: 'Patience until the moment is absolute.', type: 'focus', rotation: 1.2 }
    ]
  },
  'john-wick': {
    objectPosition: 'center 20%',
    notes: [
      { title: 'ASSIGNMENT', content: 'Total commitment to the objective at hand.', type: 'mission', rotation: -2.2 },
      { title: 'RULES', content: 'Without rules, we live with the animals.', type: 'reminder', rotation: 2.1 },
      { title: 'CONVICTION', content: 'A man of focus, commitment, and sheer will.', type: 'focus', rotation: -1.4 }
    ]
  },
  naruto: {
    objectPosition: 'center 25%',
    notes: [
      { title: 'MISSION', content: 'Never go back on your word.', type: 'mission', rotation: -2.4 },
      { title: 'REMEMBER', content: 'Believe in yourself.', type: 'reminder', rotation: 2.6 },
      { title: 'TRAINING', content: 'Keep moving forward no matter what.', type: 'training', rotation: -1.5 }
    ]
  },
  goku: {
    objectPosition: 'center 20%',
    notes: [
      { title: 'TRAINING', content: 'Push past your limits every single workout.', type: 'training', rotation: 2.4 },
      { title: 'MINDSET', content: 'There is always someone stronger to learn from.', type: 'thought', rotation: -1.8 },
      { title: 'MISSION', content: 'Eat well, train hard, protect your friends.', type: 'mission', rotation: 1.5 }
    ]
  },
  vigilante: {
    objectPosition: 'center 20%',
    notes: [
      { title: 'RECON', content: 'Map all unknown variables before deployment.', type: 'focus', rotation: -2.2 },
      { title: 'TACTICS', content: 'Silence and swiftness conquer brute force.', type: 'reminder', rotation: 1.9 },
      { title: 'DIRECTIVE', content: 'Own the night sector.', type: 'mission', rotation: -1.3 }
    ]
  },
  stoic: {
    objectPosition: 'center 20%',
    notes: [
      { title: 'CONTROL', content: 'Focus strictly on what is within your power.', type: 'reminder', rotation: -2 },
      { title: 'MEDITATION', content: 'The obstacle is the way.', type: 'thought', rotation: 2 },
      { title: 'VIRTUE', content: 'Waste no more time arguing what a good man should be. Be one.', type: 'quote', rotation: -1.2 }
    ]
  },
  strategist: {
    objectPosition: 'center 20%',
    notes: [
      { title: 'OBJECTIVE', content: 'Look three moves ahead of the current tension.', type: 'focus', rotation: 2.3 },
      { title: 'PRINCIPIA', content: 'Do not fight where the enemy expects you.', type: 'idea', rotation: -1.7 },
      { title: 'LEVERAGE', content: 'Position beats exertion.', type: 'thought', rotation: 1.4 }
    ]
  },
  ronin: {
    objectPosition: 'center 20%',
    notes: [
      { title: 'PATH', content: 'Follow the single path without distraction.', type: 'reminder', rotation: -2.4 },
      { title: 'MASTERY', content: 'One cut, perfectly placed.', type: 'focus', rotation: 1.8 },
      { title: 'FREEDOM', content: 'Carry no regret for past storms.', type: 'thought', rotation: -1.5 }
    ]
  }
};

for (const [id, config] of Object.entries(personaConfigs)) {
  const marker = `id: '${id}'`;
  const idx = content.indexOf(marker);
  if (idx === -1) continue;

  // Check if artwork is already injected
  const nextClosing = content.indexOf('avatarIcon:', idx);
  if (nextClosing === -1) continue;

  const artworkString = `artwork: {
      main: 'characters/${id}/character.svg',
      background: 'characters/${id}/background.svg',
      thumbnail: 'characters/${id}/character.svg',
      objectPosition: '${config.objectPosition}'
    },`;

  const notesJson = JSON.stringify(config.notes, null, 6).replace(/"([^"]+)":/g, '$1:');
  const notesString = `defaultNotes: ${notesJson},`;

  // We inject artwork right before backgroundConfig or after avatarIcon
  if (!content.includes(`main: 'characters/${id}/character.svg'`)) {
    content = content.slice(0, nextClosing) + artworkString + '\n    ' + notesString + '\n    ' + content.slice(nextClosing);
    console.log(`Injected artwork & defaultNotes for ${id}`);
  }
}

fs.writeFileSync(filePath, content, 'utf8');
console.log('builtInPersonas.ts updated successfully!');
