import fs from 'node:fs';
import path from 'node:path';

const SOURCE_90S = '/home/mikaeldo/game-sources/90s-games/games';
const SOURCE_WEB = '/home/mikaeldo/game-sources/web-games';

const EXCLUDED_90S = new Set(['agar', 'flappy', 'flappy-fall', 'frogger', 'pacman', 'space-invaders', 'tetris', 'pong']);

// Mapeamento de slugs do catalogo para os repositorios
const catalog = [
  // Fonte A - 90s games (106)
  { id: 'ext-2048', name: '2048', category: 'puzzle', repo: '90s', slug: '2048' },
  { id: 'ext-8bit-quest', name: '8-Bit Quest', category: 'arcade-adventure', repo: '90s', slug: '8bit-quest' },
  { id: 'ext-apex-predator', name: 'Apex Predator', category: 'arcade-reflex', repo: '90s', slug: 'apex-predator' },
  { id: 'ext-arcade-classic', name: 'Arcade Classic', category: 'arcade-reflex', repo: '90s', slug: 'arcade-classic' },
  { id: 'ext-arcade-fever', name: 'Arcade Fever', category: 'arcade-reflex', repo: '90s', slug: 'arcade-fever' },
  { id: 'ext-orbit-shatter', name: 'Orbit Shatter', category: 'physics-skill', repo: '90s', slug: 'asteroids' },
  { id: 'ext-aurora-burst', name: 'Aurora Burst', category: 'satisfying-visual', repo: '90s', slug: 'aurora-burst' },
  { id: 'ext-aurora-dance', name: 'Aurora Dance', category: 'rhythm-music', repo: '90s', slug: 'aurora-dance' },
  { id: 'ext-binary-blast', name: 'Binary Blast', category: 'puzzle', repo: '90s', slug: 'binary-blast' },
  { id: 'ext-block-squad', name: 'Block Squad', category: 'satisfying-visual', repo: '90s', slug: 'block-squad' },
  { id: 'ext-bounce-palace', name: 'Bounce Palace', category: 'physics-skill', repo: '90s', slug: 'bounce-palace' },
  { id: 'ext-brick-break', name: 'Brick Break', category: 'physics-skill', repo: '90s', slug: 'breakout' },
  { id: 'ext-brick-blaster', name: 'Brick Blaster', category: 'arcade-reflex', repo: '90s', slug: 'brick-blaster' },
  { id: 'ext-bullet-hell', name: 'Bullet Hell', category: 'arcade-reflex', repo: '90s', slug: 'bullet-hell' },
  { id: 'ext-cartridge-dash', name: 'Cartridge Dash', category: 'arcade-reflex', repo: '90s', slug: 'cartridge-dash' },
  { id: 'ext-cassette-quest', name: 'Cassette Quest', category: 'arcade-adventure', repo: '90s', slug: 'cassette-quest' },
  { id: 'ext-chain-reaction', name: 'Chain Reaction', category: 'satisfying-visual', repo: '90s', slug: 'chain-reaction' },
  { id: 'ext-chiptune-battle', name: 'Chiptune Battle', category: 'rhythm-music', repo: '90s', slug: 'chip-tune-battle' },
  { id: 'ext-chrono-jump', name: 'Chrono Jump', category: 'arcade-reflex', repo: '90s', slug: 'chrono-jump' },
  { id: 'ext-cipher-crack', name: 'Cipher Crack', category: 'puzzle', repo: '90s', slug: 'cipher-crack' },
  { id: 'ext-code-runner', name: 'Code Runner', category: 'arcade-reflex', repo: '90s', slug: 'code-runner' },
  { id: 'ext-color-match', name: 'Color Match', category: 'sort-color', repo: '90s', slug: 'color-match' },
  { id: 'ext-combo-master', name: 'Combo Master', category: 'arcade-reflex', repo: '90s', slug: 'combo-master' },
  { id: 'ext-crystal-dash', name: 'Crystal Dash', category: 'arcade-reflex', repo: '90s', slug: 'crystal-dash' },
  { id: 'ext-crystal-fusion', name: 'Crystal Fusion', category: 'satisfying-visual', repo: '90s', slug: 'crystal-fusion' },
  { id: 'ext-cyber-breach', name: 'Cyber Breach', category: 'puzzle', repo: '90s', slug: 'cyber-breach' },
  { id: 'ext-cyber-rush', name: 'Cyber Rush', category: 'arcade-reflex', repo: '90s', slug: 'cyber-rush' },
  { id: 'ext-data-surge', name: 'Data Surge', category: 'arcade-reflex', repo: '90s', slug: 'data-surge' },
  { id: 'ext-digital-maze', name: 'Digital Maze', category: 'puzzle', repo: '90s', slug: 'digital-maze' },
  { id: 'ext-earth-digger', name: 'Earth Digger', category: 'satisfying-visual', repo: '90s', slug: 'earth-digger' },
  { id: 'ext-earthquake-survival', name: 'Earthquake Survival', category: 'arcade-reflex', repo: '90s', slug: 'earthquake-survival' },
  { id: 'ext-echo-sync', name: 'Echo Sync', category: 'rhythm-music', repo: '90s', slug: 'echo-sync' },
  { id: 'ext-eclipse-runner', name: 'Eclipse Runner', category: 'arcade-reflex', repo: '90s', slug: 'eclipse-runner' },
  { id: 'ext-fast-reflex', name: 'Fast Reflex', category: 'arcade-reflex', repo: '90s', slug: 'fast-reflex' },
  { id: 'ext-flow-state', name: 'Flow State', category: 'satisfying-visual', repo: '90s', slug: 'flow-state' },
  { id: 'ext-forest-guardian', name: 'Forest Guardian', category: 'arcade-adventure', repo: '90s', slug: 'forest-guardian' },
  { id: 'ext-frost-maze', name: 'Frost Maze', category: 'puzzle', repo: '90s', slug: 'frost-maze' },
  { id: 'ext-gravity-ball', name: 'Gravity Ball', category: 'physics-skill', repo: '90s', slug: 'gravity-ball' },
  { id: 'ext-hanoi', name: 'Tower of Hanoi', category: 'puzzle', repo: '90s', slug: 'hanoi' },
  { id: 'ext-hexagon-defense', name: 'Hexagon Defense', category: 'arcade-reflex', repo: '90s', slug: 'hexagon-defense' },
  { id: 'ext-inferno-dash', name: 'Inferno Dash', category: 'arcade-reflex', repo: '90s', slug: 'inferno-dash' },
  { id: 'ext-infinity-burst', name: 'Infinity Burst', category: 'arcade-reflex', repo: '90s', slug: 'infinity-burst' },
  { id: 'ext-jump-quest', name: 'Jump Quest', category: 'arcade-reflex', repo: '90s', slug: 'jump-quest' },
  { id: 'ext-laser-defender', name: 'Laser Defender', category: 'arcade-reflex', repo: '90s', slug: 'laser-defender' },
  { id: 'ext-laser-grid', name: 'Laser Grid', category: 'puzzle', repo: '90s', slug: 'laser-grid' },
  { id: 'ext-lightning-strike', name: 'Lightning Strike', category: 'arcade-reflex', repo: '90s', slug: 'lightning-strike' },
  { id: 'ext-logic-gate', name: 'Logic Gate', category: 'puzzle', repo: '90s', slug: 'logic-gate' },
  { id: 'ext-marble-run', name: 'Marble Run', category: 'physics-skill', repo: '90s', slug: 'marble-run' },
  { id: 'ext-math-marathon', name: 'Math Marathon', category: 'puzzle', repo: '90s', slug: 'math-marathon' },
  { id: 'ext-matrix-trace', name: 'Matrix Trace', category: 'puzzle', repo: '90s', slug: 'matrix-trace' },
  { id: 'ext-memory', name: 'Memory Sequence', category: 'puzzle', repo: '90s', slug: 'memory' },
  { id: 'ext-meteor-strike', name: 'Meteor Strike', category: 'arcade-reflex', repo: '90s', slug: 'meteor-strike' },
  { id: 'ext-minesweeper', name: 'Minefield Logic', category: 'puzzle', repo: '90s', slug: 'minesweeper' },
  { id: 'ext-minimalist-zen', name: 'Minimalist Zen', category: 'satisfying-visual', repo: '90s', slug: 'minimalist-zen' },
  { id: 'ext-nature-collector', name: 'Nature Collector', category: 'satisfying-visual', repo: '90s', slug: 'nature-collector' },
  { id: 'ext-nebula-collector', name: 'Nebula Collector', category: 'satisfying-visual', repo: '90s', slug: 'nebula-collector' },
  { id: 'ext-neon-portal', name: 'Neon Portal', category: 'puzzle', repo: '90s', slug: 'neon-portal' },
  { id: 'ext-neon-surge', name: 'Neon Surge', category: 'arcade-reflex', repo: '90s', slug: 'neon-surge' },
  { id: 'ext-nexus-blocks', name: 'Nexus Blocks', category: 'satisfying-visual', repo: '90s', slug: 'nexus-blocks' },
  { id: 'ext-nexus-painter', name: 'Nexus Painter', category: 'satisfying-visual', repo: '90s', slug: 'nexus-painter' },
  { id: 'ext-nova-strike', name: 'Nova Strike', category: 'arcade-reflex', repo: '90s', slug: 'nova-strike' },
  { id: 'ext-ocean-explorer', name: 'Ocean Explorer', category: 'mini-simulation', repo: '90s', slug: 'ocean-explorer' },
  { id: 'ext-orbit-defender', name: 'Orbit Defender', category: 'arcade-reflex', repo: '90s', slug: 'orbit-defender' },
  { id: 'ext-phantom-path', name: 'Phantom Path', category: 'puzzle', repo: '90s', slug: 'phantom-path' },
  { id: 'ext-paddle-rally', name: 'Paddle Rally', category: 'physics-skill', repo: '90s', slug: 'ping-pong-2p' },
  { id: 'ext-pixel-blast', name: 'Pixel Blast', category: 'arcade-reflex', repo: '90s', slug: 'pixel-blast' },
  { id: 'ext-pixel-painter', name: 'Pixel Painter', category: 'satisfying-visual', repo: '90s', slug: 'pixel-painter' },
  { id: 'ext-pixel-perfect', name: 'Pixel Perfect', category: 'puzzle', repo: '90s', slug: 'pixel-perfect' },
  { id: 'ext-plasma-collector', name: 'Plasma Collector', category: 'satisfying-visual', repo: '90s', slug: 'plasma-collector' },
  { id: 'ext-prism-match', name: 'Prism Match', category: 'sort-color', repo: '90s', slug: 'prism-match' },
  { id: 'ext-pulse-beat', name: 'Pulse Beat', category: 'rhythm-music', repo: '90s', slug: 'pulse-beat' },
  { id: 'ext-pulse-runner', name: 'Pulse Runner', category: 'arcade-reflex', repo: '90s', slug: 'pulse-runner' },
  { id: 'ext-puzzle-match', name: 'Puzzle Match', category: 'puzzle', repo: '90s', slug: 'puzzle-match' },
  { id: 'ext-quake-runner', name: 'Quake Runner', category: 'arcade-reflex', repo: '90s', slug: 'quake-runner' },
  { id: 'ext-quantum-sync', name: 'Quantum Sync', category: 'puzzle', repo: '90s', slug: 'quantum-sync' },
  { id: 'ext-quick-tap', name: 'Quick Tap', category: 'arcade-reflex', repo: '90s', slug: 'quick-tap' },
  { id: 'ext-resonance-grid', name: 'Resonance Grid', category: 'puzzle', repo: '90s', slug: 'resonance-grid' },
  { id: 'ext-retro-racer', name: 'Retro Racer', category: 'racing-movement', repo: '90s', slug: 'retro-racer' },
  { id: 'ext-rhythm-master', name: 'Rhythm Master', category: 'rhythm-music', repo: '90s', slug: 'rhythm-master' },
  { id: 'ext-rhythm-tap', name: 'Rhythm Tap', category: 'rhythm-music', repo: '90s', slug: 'rhythm-tap' },
  { id: 'ext-riddle-realm', name: 'Riddle Realm', category: 'puzzle', repo: '90s', slug: 'riddle-realm' },
  { id: 'ext-rotator', name: 'Rotator', category: 'puzzle', repo: '90s', slug: 'rotator' },
  { id: 'ext-sequence-solver', name: 'Sequence Solver', category: 'puzzle', repo: '90s', slug: 'sequence-solver' },
  { id: 'ext-shadow-dash', name: 'Shadow Dash', category: 'arcade-reflex', repo: '90s', slug: 'shadow-dash' },
  { id: 'ext-pattern-echo', name: 'Pattern Echo', category: 'puzzle', repo: '90s', slug: 'simon' },
  { id: 'ext-sky-flyer', name: 'Sky Flyer', category: 'arcade-reflex', repo: '90s', slug: 'sky-flyer' },
  { id: 'ext-snake', name: 'Snake', category: 'arcade-reflex', repo: '90s', slug: 'snake' },
  { id: 'ext-crate-shift', name: 'Crate Shift', category: 'puzzle', repo: '90s', slug: 'sokoban' },
  { id: 'ext-solar-flare', name: 'Solar Flare', category: 'satisfying-visual', repo: '90s', slug: 'solar-flare' },
  { id: 'ext-space-maze', name: 'Space Maze', category: 'puzzle', repo: '90s', slug: 'space-maze' },
  { id: 'ext-spectrum-runner', name: 'Spectrum Runner', category: 'arcade-reflex', repo: '90s', slug: 'spectrum-runner' },
  { id: 'ext-surge-defender', name: 'Surge Defender', category: 'arcade-reflex', repo: '90s', slug: 'surge-defender' },
  { id: 'ext-synth-wave', name: 'Synth Wave', category: 'rhythm-music', repo: '90s', slug: 'synth-wave' },
  { id: 'ext-tempest-surge', name: 'Tempest Surge', category: 'arcade-reflex', repo: '90s', slug: 'tempest-surge' },
  { id: 'ext-tidal-wave', name: 'Tidal Wave', category: 'satisfying-visual', repo: '90s', slug: 'tidal-wave' },
  { id: 'ext-time-racer', name: 'Time Racer', category: 'racing-movement', repo: '90s', slug: 'time-racer' },
  { id: 'ext-titan-clash', name: 'Titan Clash', category: 'arcade-reflex', repo: '90s', slug: 'titan-clash' },
  { id: 'ext-tornado-vortex', name: 'Tornado Vortex', category: 'satisfying-visual', repo: '90s', slug: 'tornado-vortex' },
  { id: 'ext-tsunami-escape', name: 'Tsunami Escape', category: 'arcade-reflex', repo: '90s', slug: 'tsunami-escape' },
  { id: 'ext-vaporwave-escape', name: 'Vaporwave Escape', category: 'arcade-reflex', repo: '90s', slug: 'vaporwave-escape' },
  { id: 'ext-velocity-zero', name: 'Velocity Zero', category: 'racing-movement', repo: '90s', slug: 'velocity-zero' },
  { id: 'ext-void-collector', name: 'Void Collector', category: 'satisfying-visual', repo: '90s', slug: 'void-collector' },
  { id: 'ext-void-escape', name: 'Void Escape', category: 'arcade-reflex', repo: '90s', slug: 'void-escape' },
  { id: 'ext-void-jumper', name: 'Void Jumper', category: 'arcade-reflex', repo: '90s', slug: 'void-jumper' },
  { id: 'ext-volcanic-eruption', name: 'Volcanic Eruption', category: 'satisfying-visual', repo: '90s', slug: 'volcanic-eruption' },
  { id: 'ext-mole-tap', name: 'Mole Tap', category: 'arcade-reflex', repo: '90s', slug: 'whack-a-mole' },

  // Fonte B - mashukui/web-games (31)
  { id: 'ext-flutter-flight', name: 'Flutter Flight', category: 'arcade-reflex', repo: 'web', slug: 'ant-flap' },
  { id: 'ext-ant-hop', name: 'Ant Hop', category: 'arcade-reflex', repo: 'web', slug: 'ant-jump' },
  { id: 'ext-block-drop', name: 'Block Drop', category: 'satisfying-visual', repo: 'web', slug: 'block-drop' },
  { id: 'ext-stack-tower', name: 'Stack Tower', category: 'satisfying-visual', repo: 'web', slug: 'stack-tower' },
  { id: 'ext-three-in-a-row', name: 'Three in a Row', category: 'puzzle', repo: 'web', slug: 'tic-tac-toe' },
  { id: 'ext-four-in-a-row', name: 'Four in a Row', category: 'puzzle', repo: 'web', slug: 'connect-four' },
  { id: 'ext-memory-match', name: 'Memory Match', category: 'puzzle', repo: 'web', slug: 'memory-match' },
  { id: 'ext-star-defender', name: 'Star Defender', category: 'arcade-reflex', repo: 'web', slug: 'star-defender' },
  { id: 'ext-desert-dash', name: 'Desert Dash', category: 'arcade-reflex', repo: 'web', slug: 'dino-run' },
  { id: 'ext-rhythm-tiles', name: 'Rhythm Tiles', category: 'rhythm-music', repo: 'web', slug: 'piano-tap' },
  { id: 'ext-street-crossing', name: 'Street Crossing', category: 'arcade-reflex', repo: 'web', slug: 'cross-road' },
  { id: 'ext-slide-puzzle', name: 'Slide Puzzle', category: 'puzzle', repo: 'web', slug: 'slide-puzzle' },
  { id: 'ext-fruit-swipe', name: 'Fruit Swipe', category: 'satisfying-visual', repo: 'web', slug: 'fruit-slice' },
  { id: 'ext-bubble-shooter', name: 'Bubble Shooter', category: 'sort-color', repo: 'web', slug: 'bubble-shooter' },
  { id: 'ext-sudoku', name: 'Sudoku', category: 'puzzle', repo: 'web', slug: 'sudoku' },
  { id: 'ext-merge-drop', name: 'Merge Drop', category: 'satisfying-visual', repo: 'web', slug: 'merge-drop' },
  { id: 'ext-water-sort', name: 'Water Sort', category: 'sort-color', repo: 'web', slug: 'water-sort' },
  { id: 'ext-slingshot', name: 'Slingshot', category: 'physics-skill', repo: 'web', slug: 'slingshot' },
  { id: 'ext-helix-drop', name: 'Helix Drop', category: 'physics-skill', repo: 'web', slug: 'helix-drop' },
  { id: 'ext-gem-cascade', name: 'Gem Cascade', category: 'sort-color', repo: 'web', slug: 'gem-match' },
  { id: 'ext-air-hockey', name: 'Air Hockey', category: 'physics-skill', repo: 'web', slug: 'air-hockey' },
  { id: 'ext-reversi', name: 'Reversi', category: 'puzzle', repo: 'web', slug: 'reversi' },
  { id: 'ext-light-switch-puzzle', name: 'Light Switch Puzzle', category: 'puzzle', repo: 'web', slug: 'lights-out' },
  { id: 'ext-pipe-connect', name: 'Pipe Connect', category: 'puzzle', repo: 'web', slug: 'pipe-connect' },
  { id: 'ext-traffic-gridlock', name: 'Traffic Gridlock', category: 'puzzle', repo: 'web', slug: 'rush-hour' },
  { id: 'ext-mahjong-link', name: 'Mahjong Link', category: 'puzzle', repo: 'web', slug: 'mahjong-link' },
  { id: 'ext-nonogram', name: 'Nonogram', category: 'puzzle', repo: 'web', slug: 'nonogram' },
  { id: 'ext-mini-golf', name: 'Mini Golf', category: 'physics-skill', repo: 'web', slug: 'mini-golf' },
  { id: 'ext-balloon-pop', name: 'Balloon Pop', category: 'satisfying-visual', repo: 'web', slug: 'balloon-pop' },
  { id: 'ext-bowling', name: 'Bowling', category: 'physics-skill', repo: 'web', slug: 'bowling' },
  { id: 'ext-hoop-shot', name: 'Hoop Shot', category: 'physics-skill', repo: 'web', slug: 'hoop-shot' },
];

function getFileSource(catalogEntry) {
  if (catalogEntry.repo === '90s') {
    return path.join(SOURCE_90S, `${catalogEntry.slug}.html`);
  } else {
    return path.join(SOURCE_WEB, catalogEntry.slug, 'index.html');
  }
}

function auditFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  const issues = [];
  const externalRefs = [];

  // Scripts externos
  const scriptMatches = content.matchAll(/<script[^>]+src=["']([^"']+)["']/g);
  for (const m of scriptMatches) {
    const src = m[1];
    if (src.startsWith('http') || src.startsWith('//')) {
      externalRefs.push({ type: 'script', url: src });
    }
  }

  // CSS externo
  const cssMatches = content.matchAll(/<link[^>]+href=["']([^"']+)["']/g);
  for (const m of cssMatches) {
    const href = m[1];
    if (href.startsWith('http') || href.startsWith('//')) {
      externalRefs.push({ type: 'css', url: href });
    }
  }

  // Iframes
  const iframeCount = (content.match(/<iframe/g) || []).length;
  if (iframeCount > 0) {
    issues.push(`Tem ${iframeCount} iframe(s)`);
  }

  // Analytics/tracking
  const trackingPatterns = ['google-analytics', 'googletagmanager', 'facebook', 'twitter', 'doubleclick', 'gtag', 'fbq', 'analytics'];
  for (const pattern of trackingPatterns) {
    if (content.toLowerCase().includes(pattern)) {
      issues.push(`Tracking detectado: ${pattern}`);
    }
  }

  // Fetch/XHR
  if (/\bfetch\b|\bXMLHttpRequest\b|\.ajax\b/.test(content)) {
    issues.push('Chamadas de rede (fetch/XHR/ajax)');
  }

  // postMessage
  if (/postMessage/.test(content)) {
    issues.push('Usa postMessage');
  }

  // Imagens externas
  const imgMatches = content.matchAll(/<img[^>]+src=["']([^"']+)["']/g);
  for (const m of imgMatches) {
    const src = m[1];
    if (src.startsWith('http') || src.startsWith('//')) {
      externalRefs.push({ type: 'img', url: src });
    }
  }

  // Fontes externas
  const fontMatches = content.matchAll(/@import\s+["']([^"']+)["']/g);
  for (const m of fontMatches) {
    if (m[1].startsWith('http') || m[1].startsWith('//')) {
      externalRefs.push({ type: 'font-import', url: m[1] });
    }
  }

  return { externalRefs, issues, size: content.length, lines: content.split('\n').length };
}

const results = [];

for (const entry of catalog) {
  const filePath = getFileSource(entry);
  if (!fs.existsSync(filePath)) {
    results.push({ ...entry, status: 'NOT_FOUND', file: filePath });
    continue;
  }

  const audit = auditFile(filePath);
  let status = 'APPROVED';
  const reasons = [];

  // Verificar excluidos
  if (entry.repo === '90s' && EXCLUDED_90S.has(entry.slug)) {
    status = 'REJECTED';
    reasons.push('Excluido por associacao a clone/franquia ou duplicacao');
  }

  // Verificar referencias externas
  if (audit.externalRefs.length > 0) {
    status = 'NEEDS_REVIEW';
    reasons.push(`Referencias externas: ${audit.externalRefs.map(r => `${r.type}:${r.url}`).join(', ')}`);
  }

  // Verificar issues
  if (audit.issues.length > 0) {
    if (status === 'APPROVED') status = 'NEEDS_REVIEW';
    reasons.push(...audit.issues);
  }

  results.push({
    ...entry,
    status,
    reasons: reasons.length > 0 ? reasons : ['Nenhum problema detectado'],
    externalRefs: audit.externalRefs,
    issues: audit.issues,
    size: audit.size,
    lines: audit.lines,
    file: filePath,
  });
}

// Relatório
let approved = 0;
let rejected = 0;
let needsReview = 0;
let notFound = 0;

console.log('=== RELATORIO DE AUDITORIA DE JOGOS ===\n');

for (const r of results) {
  switch (r.status) {
    case 'APPROVED': approved++; break;
    case 'REJECTED': rejected++; break;
    case 'NEEDS_REVIEW': needsReview++; break;
    case 'NOT_FOUND': notFound++; break;
  }
  console.log(`${r.id.padEnd(28)} | ${r.status.padEnd(13)} | ${r.repo}/${r.slug} | ${r.reasons.join('; ')}`);
}

console.log(`\n=== RESUMO ===`);
console.log(`Total: ${results.length}`);
console.log(`APROVADOS: ${approved}`);
console.log(`REJEITADOS: ${rejected}`);
console.log(`NEEDS_REVIEW: ${needsReview}`);
console.log(`NAO_ENCONTRADOS: ${notFound}`);

// Salvar relatorio JSON
const report = {
  generatedAt: new Date().toISOString(),
  summary: { total: results.length, approved, rejected, needsReview, notFound },
  results,
};
fs.writeFileSync('/home/mikaeldo/microgames-137-games/audit-report.json', JSON.stringify(report, null, 2));
console.log('\nRelatorio salvo em audit-report.json');
