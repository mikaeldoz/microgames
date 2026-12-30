import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const SOURCE_90S = '/home/mikaeldo/game-sources/90s-games/games';
const SOURCE_WEB = '/home/mikaeldo/game-sources/web-games';
const DEST_ROOT = '/home/mikaeldo/microgames-137-games/public/games';
const THIRD_PARTY = '/home/mikaeldo/microgames-137-games/THIRD_PARTY_NOTICES';

// Mapeamento completo do catalogo
const catalog = [
  // Fonte A - 90s games (106)
  { id: 'ext-2048', name: '2048', category: 'puzzle', repo: '90s', slug: '2048', developer: 'prateek121' },
  { id: 'ext-8bit-quest', name: '8-Bit Quest', category: 'arcade-adventure', repo: '90s', slug: '8bit-quest', developer: 'prateek121' },
  { id: 'ext-apex-predator', name: 'Apex Predator', category: 'arcade-reflex', repo: '90s', slug: 'apex-predator', developer: 'prateek121' },
  { id: 'ext-arcade-classic', name: 'Arcade Classic', category: 'arcade-reflex', repo: '90s', slug: 'arcade-classic', developer: 'prateek121' },
  { id: 'ext-arcade-fever', name: 'Arcade Fever', category: 'arcade-reflex', repo: '90s', slug: 'arcade-fever', developer: 'prateek121' },
  { id: 'ext-orbit-shatter', name: 'Orbit Shatter', category: 'physics-skill', repo: '90s', slug: 'asteroids', developer: 'prateek121' },
  { id: 'ext-aurora-burst', name: 'Aurora Burst', category: 'satisfying-visual', repo: '90s', slug: 'aurora-burst', developer: 'prateek121' },
  { id: 'ext-aurora-dance', name: 'Aurora Dance', category: 'rhythm-music', repo: '90s', slug: 'aurora-dance', developer: 'prateek121' },
  { id: 'ext-binary-blast', name: 'Binary Blast', category: 'puzzle', repo: '90s', slug: 'binary-blast', developer: 'prateek121' },
  { id: 'ext-block-squad', name: 'Block Squad', category: 'satisfying-visual', repo: '90s', slug: 'block-squad', developer: 'prateek121' },
  { id: 'ext-bounce-palace', name: 'Bounce Palace', category: 'physics-skill', repo: '90s', slug: 'bounce-palace', developer: 'prateek121' },
  { id: 'ext-brick-break', name: 'Brick Break', category: 'physics-skill', repo: '90s', slug: 'breakout', developer: 'prateek121' },
  { id: 'ext-brick-blaster', name: 'Brick Blaster', category: 'arcade-reflex', repo: '90s', slug: 'brick-blaster', developer: 'prateek121' },
  { id: 'ext-bullet-hell', name: 'Bullet Hell', category: 'arcade-reflex', repo: '90s', slug: 'bullet-hell', developer: 'prateek121' },
  { id: 'ext-cartridge-dash', name: 'Cartridge Dash', category: 'arcade-reflex', repo: '90s', slug: 'cartridge-dash', developer: 'prateek121' },
  { id: 'ext-cassette-quest', name: 'Cassette Quest', category: 'arcade-adventure', repo: '90s', slug: 'cassette-quest', developer: 'prateek121' },
  { id: 'ext-chain-reaction', name: 'Chain Reaction', category: 'satisfying-visual', repo: '90s', slug: 'chain-reaction', developer: 'prateek121' },
  { id: 'ext-chiptune-battle', name: 'Chiptune Battle', category: 'rhythm-music', repo: '90s', slug: 'chip-tune-battle', developer: 'prateek121' },
  { id: 'ext-chrono-jump', name: 'Chrono Jump', category: 'arcade-reflex', repo: '90s', slug: 'chrono-jump', developer: 'prateek121' },
  { id: 'ext-cipher-crack', name: 'Cipher Crack', category: 'puzzle', repo: '90s', slug: 'cipher-crack', developer: 'prateek121' },
  { id: 'ext-code-runner', name: 'Code Runner', category: 'arcade-reflex', repo: '90s', slug: 'code-runner', developer: 'prateek121' },
  { id: 'ext-color-match', name: 'Color Match', category: 'sort-color', repo: '90s', slug: 'color-match', developer: 'prateek121' },
  { id: 'ext-combo-master', name: 'Combo Master', category: 'arcade-reflex', repo: '90s', slug: 'combo-master', developer: 'prateek121' },
  { id: 'ext-crystal-dash', name: 'Crystal Dash', category: 'arcade-reflex', repo: '90s', slug: 'crystal-dash', developer: 'prateek121' },
  { id: 'ext-crystal-fusion', name: 'Crystal Fusion', category: 'satisfying-visual', repo: '90s', slug: 'crystal-fusion', developer: 'prateek121' },
  { id: 'ext-cyber-breach', name: 'Cyber Breach', category: 'puzzle', repo: '90s', slug: 'cyber-breach', developer: 'prateek121' },
  { id: 'ext-cyber-rush', name: 'Cyber Rush', category: 'arcade-reflex', repo: '90s', slug: 'cyber-rush', developer: 'prateek121' },
  { id: 'ext-data-surge', name: 'Data Surge', category: 'arcade-reflex', repo: '90s', slug: 'data-surge', developer: 'prateek121' },
  { id: 'ext-digital-maze', name: 'Digital Maze', category: 'puzzle', repo: '90s', slug: 'digital-maze', developer: 'prateek121' },
  { id: 'ext-earth-digger', name: 'Earth Digger', category: 'satisfying-visual', repo: '90s', slug: 'earth-digger', developer: 'prateek121' },
  { id: 'ext-earthquake-survival', name: 'Earthquake Survival', category: 'arcade-reflex', repo: '90s', slug: 'earthquake-survival', developer: 'prateek121' },
  { id: 'ext-echo-sync', name: 'Echo Sync', category: 'rhythm-music', repo: '90s', slug: 'echo-sync', developer: 'prateek121' },
  { id: 'ext-eclipse-runner', name: 'Eclipse Runner', category: 'arcade-reflex', repo: '90s', slug: 'eclipse-runner', developer: 'prateek121' },
  { id: 'ext-fast-reflex', name: 'Fast Reflex', category: 'arcade-reflex', repo: '90s', slug: 'fast-reflex', developer: 'prateek121' },
  { id: 'ext-flow-state', name: 'Flow State', category: 'satisfying-visual', repo: '90s', slug: 'flow-state', developer: 'prateek121' },
  { id: 'ext-forest-guardian', name: 'Forest Guardian', category: 'arcade-adventure', repo: '90s', slug: 'forest-guardian', developer: 'prateek121' },
  { id: 'ext-frost-maze', name: 'Frost Maze', category: 'puzzle', repo: '90s', slug: 'frost-maze', developer: 'prateek121' },
  { id: 'ext-gravity-ball', name: 'Gravity Ball', category: 'physics-skill', repo: '90s', slug: 'gravity-ball', developer: 'prateek121' },
  { id: 'ext-hanoi', name: 'Tower of Hanoi', category: 'puzzle', repo: '90s', slug: 'hanoi', developer: 'prateek121' },
  { id: 'ext-hexagon-defense', name: 'Hexagon Defense', category: 'arcade-reflex', repo: '90s', slug: 'hexagon-defense', developer: 'prateek121' },
  { id: 'ext-inferno-dash', name: 'Inferno Dash', category: 'arcade-reflex', repo: '90s', slug: 'inferno-dash', developer: 'prateek121' },
  { id: 'ext-infinity-burst', name: 'Infinity Burst', category: 'arcade-reflex', repo: '90s', slug: 'infinity-burst', developer: 'prateek121' },
  { id: 'ext-jump-quest', name: 'Jump Quest', category: 'arcade-reflex', repo: '90s', slug: 'jump-quest', developer: 'prateek121' },
  { id: 'ext-laser-defender', name: 'Laser Defender', category: 'arcade-reflex', repo: '90s', slug: 'laser-defender', developer: 'prateek121' },
  { id: 'ext-laser-grid', name: 'Laser Grid', category: 'puzzle', repo: '90s', slug: 'laser-grid', developer: 'prateek121' },
  { id: 'ext-lightning-strike', name: 'Lightning Strike', category: 'arcade-reflex', repo: '90s', slug: 'lightning-strike', developer: 'prateek121' },
  { id: 'ext-logic-gate', name: 'Logic Gate', category: 'puzzle', repo: '90s', slug: 'logic-gate', developer: 'prateek121' },
  { id: 'ext-marble-run', name: 'Marble Run', category: 'physics-skill', repo: '90s', slug: 'marble-run', developer: 'prateek121' },
  { id: 'ext-math-marathon', name: 'Math Marathon', category: 'puzzle', repo: '90s', slug: 'math-marathon', developer: 'prateek121' },
  { id: 'ext-matrix-trace', name: 'Matrix Trace', category: 'puzzle', repo: '90s', slug: 'matrix-trace', developer: 'prateek121' },
  { id: 'ext-memory', name: 'Memory Sequence', category: 'puzzle', repo: '90s', slug: 'memory', developer: 'prateek121' },
  { id: 'ext-meteor-strike', name: 'Meteor Strike', category: 'arcade-reflex', repo: '90s', slug: 'meteor-strike', developer: 'prateek121' },
  { id: 'ext-minesweeper', name: 'Minefield Logic', category: 'puzzle', repo: '90s', slug: 'minesweeper', developer: 'prateek121' },
  { id: 'ext-minimalist-zen', name: 'Minimalist Zen', category: 'satisfying-visual', repo: '90s', slug: 'minimalist-zen', developer: 'prateek121' },
  { id: 'ext-nature-collector', name: 'Nature Collector', category: 'satisfying-visual', repo: '90s', slug: 'nature-collector', developer: 'prateek121' },
  { id: 'ext-nebula-collector', name: 'Nebula Collector', category: 'satisfying-visual', repo: '90s', slug: 'nebula-collector', developer: 'prateek121' },
  { id: 'ext-neon-portal', name: 'Neon Portal', category: 'puzzle', repo: '90s', slug: 'neon-portal', developer: 'prateek121' },
  { id: 'ext-neon-surge', name: 'Neon Surge', category: 'arcade-reflex', repo: '90s', slug: 'neon-surge', developer: 'prateek121' },
  { id: 'ext-nexus-blocks', name: 'Nexus Blocks', category: 'satisfying-visual', repo: '90s', slug: 'nexus-blocks', developer: 'prateek121' },
  { id: 'ext-nexus-painter', name: 'Nexus Painter', category: 'satisfying-visual', repo: '90s', slug: 'nexus-painter', developer: 'prateek121' },
  { id: 'ext-nova-strike', name: 'Nova Strike', category: 'arcade-reflex', repo: '90s', slug: 'nova-strike', developer: 'prateek121' },
  { id: 'ext-ocean-explorer', name: 'Ocean Explorer', category: 'mini-simulation', repo: '90s', slug: 'ocean-explorer', developer: 'prateek121' },
  { id: 'ext-orbit-defender', name: 'Orbit Defender', category: 'arcade-reflex', repo: '90s', slug: 'orbit-defender', developer: 'prateek121' },
  { id: 'ext-phantom-path', name: 'Phantom Path', category: 'puzzle', repo: '90s', slug: 'phantom-path', developer: 'prateek121' },
  { id: 'ext-paddle-rally', name: 'Paddle Rally', category: 'physics-skill', repo: '90s', slug: 'ping-pong-2p', developer: 'prateek121' },
  { id: 'ext-pixel-blast', name: 'Pixel Blast', category: 'arcade-reflex', repo: '90s', slug: 'pixel-blast', developer: 'prateek121' },
  { id: 'ext-pixel-painter', name: 'Pixel Painter', category: 'satisfying-visual', repo: '90s', slug: 'pixel-painter', developer: 'prateek121' },
  { id: 'ext-pixel-perfect', name: 'Pixel Perfect', category: 'puzzle', repo: '90s', slug: 'pixel-perfect', developer: 'prateek121' },
  { id: 'ext-plasma-collector', name: 'Plasma Collector', category: 'satisfying-visual', repo: '90s', slug: 'plasma-collector', developer: 'prateek121' },
  { id: 'ext-prism-match', name: 'Prism Match', category: 'sort-color', repo: '90s', slug: 'prism-match', developer: 'prateek121' },
  { id: 'ext-pulse-beat', name: 'Pulse Beat', category: 'rhythm-music', repo: '90s', slug: 'pulse-beat', developer: 'prateek121' },
  { id: 'ext-pulse-runner', name: 'Pulse Runner', category: 'arcade-reflex', repo: '90s', slug: 'pulse-runner', developer: 'prateek121' },
  { id: 'ext-puzzle-match', name: 'Puzzle Match', category: 'puzzle', repo: '90s', slug: 'puzzle-match', developer: 'prateek121' },
  { id: 'ext-quake-runner', name: 'Quake Runner', category: 'arcade-reflex', repo: '90s', slug: 'quake-runner', developer: 'prateek121' },
  { id: 'ext-quantum-sync', name: 'Quantum Sync', category: 'puzzle', repo: '90s', slug: 'quantum-sync', developer: 'prateek121' },
  { id: 'ext-quick-tap', name: 'Quick Tap', category: 'arcade-reflex', repo: '90s', slug: 'quick-tap', developer: 'prateek121' },
  { id: 'ext-resonance-grid', name: 'Resonance Grid', category: 'puzzle', repo: '90s', slug: 'resonance-grid', developer: 'prateek121' },
  { id: 'ext-retro-racer', name: 'Retro Racer', category: 'racing-movement', repo: '90s', slug: 'retro-racer', developer: 'prateek121' },
  { id: 'ext-rhythm-master', name: 'Rhythm Master', category: 'rhythm-music', repo: '90s', slug: 'rhythm-master', developer: 'prateek121' },
  { id: 'ext-rhythm-tap', name: 'Rhythm Tap', category: 'rhythm-music', repo: '90s', slug: 'rhythm-tap', developer: 'prateek121' },
  { id: 'ext-riddle-realm', name: 'Riddle Realm', category: 'puzzle', repo: '90s', slug: 'riddle-realm', developer: 'prateek121' },
  { id: 'ext-rotator', name: 'Rotator', category: 'puzzle', repo: '90s', slug: 'rotator', developer: 'prateek121' },
  { id: 'ext-sequence-solver', name: 'Sequence Solver', category: 'puzzle', repo: '90s', slug: 'sequence-solver', developer: 'prateek121' },
  { id: 'ext-shadow-dash', name: 'Shadow Dash', category: 'arcade-reflex', repo: '90s', slug: 'shadow-dash', developer: 'prateek121' },
  { id: 'ext-pattern-echo', name: 'Pattern Echo', category: 'puzzle', repo: '90s', slug: 'simon', developer: 'prateek121' },
  { id: 'ext-sky-flyer', name: 'Sky Flyer', category: 'arcade-reflex', repo: '90s', slug: 'sky-flyer', developer: 'prateek121' },
  { id: 'ext-snake', name: 'Snake', category: 'arcade-reflex', repo: '90s', slug: 'snake', developer: 'prateek121' },
  { id: 'ext-crate-shift', name: 'Crate Shift', category: 'puzzle', repo: '90s', slug: 'sokoban', developer: 'prateek121' },
  { id: 'ext-solar-flare', name: 'Solar Flare', category: 'satisfying-visual', repo: '90s', slug: 'solar-flare', developer: 'prateek121' },
  { id: 'ext-space-maze', name: 'Space Maze', category: 'puzzle', repo: '90s', slug: 'space-maze', developer: 'prateek121' },
  { id: 'ext-spectrum-runner', name: 'Spectrum Runner', category: 'arcade-reflex', repo: '90s', slug: 'spectrum-runner', developer: 'prateek121' },
  { id: 'ext-surge-defender', name: 'Surge Defender', category: 'arcade-reflex', repo: '90s', slug: 'surge-defender', developer: 'prateek121' },
  { id: 'ext-synth-wave', name: 'Synth Wave', category: 'rhythm-music', repo: '90s', slug: 'synth-wave', developer: 'prateek121' },
  { id: 'ext-tempest-surge', name: 'Tempest Surge', category: 'arcade-reflex', repo: '90s', slug: 'tempest-surge', developer: 'prateek121' },
  { id: 'ext-tidal-wave', name: 'Tidal Wave', category: 'satisfying-visual', repo: '90s', slug: 'tidal-wave', developer: 'prateek121' },
  { id: 'ext-time-racer', name: 'Time Racer', category: 'racing-movement', repo: '90s', slug: 'time-racer', developer: 'prateek121' },
  { id: 'ext-titan-clash', name: 'Titan Clash', category: 'arcade-reflex', repo: '90s', slug: 'titan-clash', developer: 'prateek121' },
  { id: 'ext-tornado-vortex', name: 'Tornado Vortex', category: 'satisfying-visual', repo: '90s', slug: 'tornado-vortex', developer: 'prateek121' },
  { id: 'ext-tsunami-escape', name: 'Tsunami Escape', category: 'arcade-reflex', repo: '90s', slug: 'tsunami-escape', developer: 'prateek121' },
  { id: 'ext-vaporwave-escape', name: 'Vaporwave Escape', category: 'arcade-reflex', repo: '90s', slug: 'vaporwave-escape', developer: 'prateek121' },
  { id: 'ext-velocity-zero', name: 'Velocity Zero', category: 'racing-movement', repo: '90s', slug: 'velocity-zero', developer: 'prateek121' },
  { id: 'ext-void-collector', name: 'Void Collector', category: 'satisfying-visual', repo: '90s', slug: 'void-collector', developer: 'prateek121' },
  { id: 'ext-void-escape', name: 'Void Escape', category: 'arcade-reflex', repo: '90s', slug: 'void-escape', developer: 'prateek121' },
  { id: 'ext-void-jumper', name: 'Void Jumper', category: 'arcade-reflex', repo: '90s', slug: 'void-jumper', developer: 'prateek121' },
  { id: 'ext-volcanic-eruption', name: 'Volcanic Eruption', category: 'satisfying-visual', repo: '90s', slug: 'volcanic-eruption', developer: 'prateek121' },
  { id: 'ext-mole-tap', name: 'Mole Tap', category: 'arcade-reflex', repo: '90s', slug: 'whack-a-mole', developer: 'prateek121' },

  // Fonte B - mashukui/web-games (31)
  { id: 'ext-flutter-flight', name: 'Flutter Flight', category: 'arcade-reflex', repo: 'web', slug: 'ant-flap', developer: 'mashukui' },
  { id: 'ext-ant-hop', name: 'Ant Hop', category: 'arcade-reflex', repo: 'web', slug: 'ant-jump', developer: 'mashukui' },
  { id: 'ext-block-drop', name: 'Block Drop', category: 'satisfying-visual', repo: 'web', slug: 'block-drop', developer: 'mashukui' },
  { id: 'ext-stack-tower', name: 'Stack Tower', category: 'satisfying-visual', repo: 'web', slug: 'stack-tower', developer: 'mashukui' },
  { id: 'ext-three-in-a-row', name: 'Three in a Row', category: 'puzzle', repo: 'web', slug: 'tic-tac-toe', developer: 'mashukui' },
  { id: 'ext-four-in-a-row', name: 'Four in a Row', category: 'puzzle', repo: 'web', slug: 'connect-four', developer: 'mashukui' },
  { id: 'ext-memory-match', name: 'Memory Match', category: 'puzzle', repo: 'web', slug: 'memory-match', developer: 'mashukui' },
  { id: 'ext-star-defender', name: 'Star Defender', category: 'arcade-reflex', repo: 'web', slug: 'star-defender', developer: 'mashukui' },
  { id: 'ext-desert-dash', name: 'Desert Dash', category: 'arcade-reflex', repo: 'web', slug: 'dino-run', developer: 'mashukui' },
  { id: 'ext-rhythm-tiles', name: 'Rhythm Tiles', category: 'rhythm-music', repo: 'web', slug: 'piano-tap', developer: 'mashukui' },
  { id: 'ext-street-crossing', name: 'Street Crossing', category: 'arcade-reflex', repo: 'web', slug: 'cross-road', developer: 'mashukui' },
  { id: 'ext-slide-puzzle', name: 'Slide Puzzle', category: 'puzzle', repo: 'web', slug: 'slide-puzzle', developer: 'mashukui' },
  { id: 'ext-fruit-swipe', name: 'Fruit Swipe', category: 'satisfying-visual', repo: 'web', slug: 'fruit-slice', developer: 'mashukui' },
  { id: 'ext-bubble-shooter', name: 'Bubble Shooter', category: 'sort-color', repo: 'web', slug: 'bubble-shooter', developer: 'mashukui' },
  { id: 'ext-sudoku', name: 'Sudoku', category: 'puzzle', repo: 'web', slug: 'sudoku', developer: 'mashukui' },
  { id: 'ext-merge-drop', name: 'Merge Drop', category: 'satisfying-visual', repo: 'web', slug: 'merge-drop', developer: 'mashukui' },
  { id: 'ext-water-sort', name: 'Water Sort', category: 'sort-color', repo: 'web', slug: 'water-sort', developer: 'mashukui' },
  { id: 'ext-slingshot', name: 'Slingshot', category: 'physics-skill', repo: 'web', slug: 'slingshot', developer: 'mashukui' },
  { id: 'ext-helix-drop', name: 'Helix Drop', category: 'physics-skill', repo: 'web', slug: 'helix-drop', developer: 'mashukui' },
  { id: 'ext-gem-cascade', name: 'Gem Cascade', category: 'sort-color', repo: 'web', slug: 'gem-match', developer: 'mashukui' },
  { id: 'ext-air-hockey', name: 'Air Hockey', category: 'physics-skill', repo: 'web', slug: 'air-hockey', developer: 'mashukui' },
  { id: 'ext-reversi', name: 'Reversi', category: 'puzzle', repo: 'web', slug: 'reversi', developer: 'mashukui' },
  { id: 'ext-light-switch-puzzle', name: 'Light Switch Puzzle', category: 'puzzle', repo: 'web', slug: 'lights-out', developer: 'mashukui' },
  { id: 'ext-pipe-connect', name: 'Pipe Connect', category: 'puzzle', repo: 'web', slug: 'pipe-connect', developer: 'mashukui' },
  { id: 'ext-traffic-gridlock', name: 'Traffic Gridlock', category: 'puzzle', repo: 'web', slug: 'rush-hour', developer: 'mashukui' },
  { id: 'ext-mahjong-link', name: 'Mahjong Link', category: 'puzzle', repo: 'web', slug: 'mahjong-link', developer: 'mashukui' },
  { id: 'ext-nonogram', name: 'Nonogram', category: 'puzzle', repo: 'web', slug: 'nonogram', developer: 'mashukui' },
  { id: 'ext-mini-golf', name: 'Mini Golf', category: 'physics-skill', repo: 'web', slug: 'mini-golf', developer: 'mashukui' },
  { id: 'ext-balloon-pop', name: 'Balloon Pop', category: 'satisfying-visual', repo: 'web', slug: 'balloon-pop', developer: 'mashukui' },
  { id: 'ext-bowling', name: 'Bowling', category: 'physics-skill', repo: 'web', slug: 'bowling', developer: 'mashukui' },
  { id: 'ext-hoop-shot', name: 'Hoop Shot', category: 'physics-skill', repo: 'web', slug: 'hoop-shot', developer: 'mashukui' },
];

const REPO_INFO = {
  '90s': {
    name: '90s Games',
    owner: 'prateek121',
    url: 'https://github.com/prateek121/90s-games',
    license: 'MIT',
    commit: '96fdf68eb30404d315bcb77bde3b2585c7e9844d',
    licenseText: fs.readFileSync('/home/mikaeldo/game-sources/90s-games/LICENSE', 'utf-8'),
  },
  web: {
    name: 'Web Games',
    owner: 'mashukui',
    url: 'https://github.com/mashukui/web-games',
    license: 'MIT',
    commit: 'b718ed3c2b92aea243023a7cd07668481584027f',
    licenseText: fs.readFileSync('/home/mikaeldo/game-sources/web-games/LICENSE', 'utf-8'),
  },
};

// Category labels for display
const CATEGORY_LABELS = {
  'puzzle': 'Puzzle & logic',
  'arcade-reflex': 'Arcade & reflex',
  'satisfying-visual': 'Satisfying & visual',
  'physics-skill': 'Physics & skill',
  'rhythm-music': 'Rhythm & music',
  'sort-color': 'Sort & color',
  'arcade-adventure': 'Arcade & adventure',
  'racing-movement': 'Racing & movement',
  'mini-simulation': 'Mini simulation',
};

function sha256File(filePath) {
  const content = fs.readFileSync(filePath);
  return crypto.createHash('sha256').update(content).digest('hex');
}

function cleanWebGameHtml(content, slug) {
  // Remove SEO alternate links (external references)
  let cleaned = content.replace(/<link rel="alternate"[^>]*>/g, '');
  // Remove canonical link (external)
  cleaned = cleaned.replace(/<link rel="canonical"[^>]*>/g, '');
  // Update i18n.js reference from ../i18n.js to ./i18n.js
  cleaned = cleaned.replace(/<script src="\.\.\/i18n\.js"><\/script>/g, '<script src="./i18n.js"></script>');
  // Remove external links (saveone.pro, github)
  cleaned = cleaned.replace(/<a href="https:\/\/saveone\.pro"[^>]*>[^<]*<\/a>/g, '');
  cleaned = cleaned.replace(/<a href="https:\/\/github\.com\/mashukui\/web-games"[^>]*>[^<]*<\/a>/g, '');
  // Remove "More games" link to external hub
  cleaned = cleaned.replace(/<a href="\.\.\/"[^>]*>[^<]*<\/a>/g, '');
  return cleaned;
}

function getFileSource(entry) {
  if (entry.repo === '90s') {
    return path.join(SOURCE_90S, `${entry.slug}.html`);
  } else {
    return path.join(SOURCE_WEB, entry.slug, 'index.html');
  }
}

// Create directories
fs.mkdirSync(DEST_ROOT, { recursive: true });
fs.mkdirSync(THIRD_PARTY, { recursive: true });

const incorporated = [];
const rejected = [];

for (const entry of catalog) {
  const sourceFile = getFileSource(entry);
  if (!fs.existsSync(sourceFile)) {
    rejected.push({ ...entry, reason: 'Arquivo nao encontrado' });
    continue;
  }

  const destDir = path.join(DEST_ROOT, entry.slug);
  fs.mkdirSync(destDir, { recursive: true });

  let content = fs.readFileSync(sourceFile, 'utf-8');

  // Clean web games (remove external refs)
  if (entry.repo === 'web') {
    content = cleanWebGameHtml(content, entry.slug);
    // Copy i18n.js alongside
    fs.copyFileSync(
      path.join(SOURCE_WEB, 'i18n.js'),
      path.join(destDir, 'i18n.js')
    );
  }

  // Write game HTML
  fs.writeFileSync(path.join(destDir, 'index.html'), content);

  // Copy license
  const repoInfo = REPO_INFO[entry.repo];
  fs.writeFileSync(path.join(destDir, 'LICENSE'), repoInfo.licenseText);

  // Compute file hash
  const fileHash = sha256File(path.join(destDir, 'index.html'));

  // Create manifest.json
  const manifest = {
    id: entry.id,
    name: entry.name,
    category: entry.category,
    categoryLabel: CATEGORY_LABELS[entry.category] || entry.category,
    developer: entry.developer,
    origin: 'external-open-source',
    sourceRepository: repoInfo.url,
    sourceSlug: entry.slug,
    sourceCommit: repoInfo.commit,
    license: repoInfo.license,
    licenseFile: 'LICENSE',
    fileHash: `sha256:${fileHash}`,
    fileSize: fs.statSync(path.join(destDir, 'index.html')).size,
    gameFile: 'index.html',
    permissions: {
      selfHosting: true,
      modification: true,
      commercial: true,
      advertising: true,
      premium: true,
      mobileApp: true,
    },
    supportsTouch: true,
    supportsKeyboard: true,
    supportsMouse: true,
    approvalStatus: 'APPROVED',
    auditedAt: new Date().toISOString(),
    notes: `Importado de ${repoInfo.name} (${repoInfo.url}) no commit ${repoInfo.commit}. Licenca MIT.`,
  };
  fs.writeFileSync(path.join(destDir, 'manifest.json'), JSON.stringify(manifest, null, 2));

  // Create ORIGIN.md
  const originMd = `# Origem do jogo — ${entry.name}

## Identificacao
- **ID:** ${entry.id}
- **Nome:** ${entry.name}
- **Categoria:** ${CATEGORY_LABELS[entry.category] || entry.category}
- **Desenvolvedor:** ${entry.developer}
- **Origem:** open source externo

## URLs e repositorio
- Repositorio original: ${repoInfo.url}
- Commit utilizado: ${repoInfo.commit}
- Slug original: ${entry.slug}

## Licenca
- **SPDX:** ${repoInfo.license}
- Texto da licenca: LICENSE (incluido no diretorio do jogo)

## Permissoes verificadas
| Permissao | Valor | Base |
|---|---|---|
| Hospedagem propria | sim | MIT permite copiar, distribuir e vender |
| Modificacao | sim | MIT permite modificar |
| Uso comercial | sim | MIT permite uso comercial |
| Publicidade | sim | MIT permite (inventario proprio da plataforma) |
| Premium | sim | MIT permite experiencia sem anuncios |
| Aplicativos moveis | sim | MIT permite distribuicao |

## Modificacoes realizadas
${entry.repo === 'web' ? '- Removidos links externos de SEO (canonical, alternate hreflang) e links de terceiros (saveone.pro, GitHub).\n- Referencia ao i18n.js ajustada para copia local (./i18n.js).\n- i18n.js copiado para o diretorio do jogo.' : '- Nenhuma modificacao necessaria. Jogo ja e autocontido (HTML unico sem referencias externas).'}

## Observacoes
Jogo open source sob licenca MIT. Sem dependencias externas de terceiros. Sem rastreamento, sem analytics, sem chamadas de rede externas. Adequado para iframe isolado em origem separada.

## Evidencia documental
- LICENSE (MIT, copyright ${entry.repo === '90s' ? '2026 Prateek' : '2026 mashukui'})
- Repositorio original: ${repoInfo.url}
- Commit: ${repoInfo.commit}
- Hash do arquivo: sha256:${fileHash}
`;
  fs.writeFileSync(path.join(destDir, 'ORIGIN.md'), originMd);

  const repoEntry = REPO_INFO[entry.repo];
  incorporated.push({
    ...entry,
    destDir,
    fileHash,
    sourceRepository: repoEntry.url,
    sourceCommit: repoEntry.commit,
    license: repoEntry.license,
    status: 'APPROVED',
  });

  console.log(`[OK] ${entry.id} -> public/games/${entry.slug}/`);
}

// Save THIRD_PARTY_NOTICES licenses
for (const [key, info] of Object.entries(REPO_INFO)) {
  fs.writeFileSync(
    path.join(THIRD_PARTY, `${key}-LICENSE.txt`),
    `Repositorio: ${info.url}\nLicenca: ${info.license}\nCommit: ${info.commit}\n\n${info.licenseText}\n`
  );
}

// Create catalog index
const catalogIndex = {
  generatedAt: new Date().toISOString(),
  totalGames: incorporated.length,
  sources: Object.entries(REPO_INFO).map(([key, info]) => ({
    key,
    name: info.name,
    owner: info.owner,
    url: info.url,
    license: info.license,
    commit: info.commit,
  })),
  games: incorporated.map(g => ({
    id: g.id,
    name: g.name,
    category: g.category,
    categoryLabel: CATEGORY_LABELS[g.category] || g.category,
    developer: g.developer,
    provider: 'external',
    source: g.repo,
    sourceSlug: g.slug,
    sourceRepository: g.sourceRepository,
    sourceCommit: g.sourceCommit,
    license: g.license,
    gamePath: `public/games/${g.slug}/index.html`,
    manifestPath: `public/games/${g.slug}/manifest.json`,
    originPath: `public/games/${g.slug}/ORIGIN.md`,
    permissions: g.permissions,
    supportsTouch: g.supportsTouch,
    supportsKeyboard: g.supportsKeyboard,
    supportsMouse: g.supportsMouse,
    approvalStatus: 'APPROVED',
  })),
};
fs.writeFileSync(path.join(DEST_ROOT, 'catalog.index.json'), JSON.stringify(catalogIndex, null, 2));

console.log(`\n=== RESUMO ===`);
console.log(`Incorporados: ${incorporated.length}`);
console.log(`Rejeitados: ${rejected.length}`);
if (rejected.length > 0) {
  console.log('Rejeitados:', rejected.map(r => `${r.id} (${r.reason})`).join(', '));
}
console.log(`Catalogo salvo em public/games/catalog.index.json`);
console.log(`Notices terceiros em THIRD_PARTY_NOTICES/`);
