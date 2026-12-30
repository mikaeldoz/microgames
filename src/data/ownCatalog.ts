/**
 * Catalogo proprio de jogos aprovados (hospedados por nos).
 * Cada jogo e um pacote isolado em game-catalog/<jogo>/, servido em origem separada.
 * Metadados com licencas comprovadas (consulte docs/GAME_CATALOG_AND_LICENSE_REGISTER.md).
 */

import type { Game } from '../types';
import { getGamesOrigin } from '../lib/gameOrigin';

const ownBasePermission: Game['permissions'] = {
  provider_managed_ads: false,
  platform_ads_allowed: false,
  ad_free_allowed: true, // experencia sem anuncios (Premium) permitida — licenca MIT
  web_allowed: true,
  android_allowed: false, // requer confirmacao contratual/asset antes de app nativo
  ios_allowed: false,
  source: 'open source — hospedado proprio',
  approvalStatus: 'approved',
};

function gameUrl(relativePath: string): string {
  return new URL(relativePath, getGamesOrigin()).href;
}

export const ownGames: Game[] = [
  {
    id: 'own-2048',
    title: '2048',
    category: 'puzzle',
    description: 'Junte os numeros ate alcançar o tile 2048. Jogo open source (MIT) de Gabriele Cirulli, hospedado por nos.',
    provider: 'own',
    providerGameId: undefined,
    assets: {
      thumbnailUrl: '',
      iframeUrl: gameUrl('game-catalog/2048/index.html'),
    },
    permissions: { ...ownBasePermission },
    controls: ['keyboard', 'touch', 'mouse'],
    estimatedSizeKb: 625,
  },
  {
    id: 'own-fifteen-puzzle',
    title: 'Fifteen Puzzle',
    category: 'sort-puzzle',
    description: 'Deslize as pecas ate ordena-las de 1 a 15. Jogo open source (MIT) de Lorenzo Cioni, hospedado por nos.',
    provider: 'own',
    providerGameId: undefined,
    assets: {
      thumbnailUrl: '',
      iframeUrl: gameUrl('game-catalog/fifteen-puzzle/index.html'),
    },
    permissions: { ...ownBasePermission },
    controls: ['touch', 'mouse', 'keyboard'],
    estimatedSizeKb: 1374,
  },
];

export const ownCategories = [
  { key: 'puzzle', label: 'Puzzle' },
  { key: 'sort-puzzle', label: 'Sort & Puzzle' },
];

export function getOwnGames(): Game[] {
  return [...ownGames];
}

export function getOwnGameById(id: string): Game | undefined {
  return ownGames.find((g) => g.id === id);
}
