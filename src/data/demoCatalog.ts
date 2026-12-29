/**
 * Catálogo de demonstração com metadados fictícios.
 * NENHUM jogo comercial importado, rasurado ou hospedado.
 * Apenas dados de estrutura para validar rotas, player e fluxos localmente.
 */

import type { Game } from '../types';

const basePermission: Game['permissions'] = {
  provider_managed_ads: false,
  platform_ads_allowed: false,
  ad_free_allowed: false,
  web_allowed: true,
  android_allowed: false,
  ios_allowed: false,
  source: 'dados de demonstração — sem contrato comercial',
  approvalStatus: 'pending',
};

export const demoGames: Game[] = [
  {
    id: 'demo-001',
    title: 'Organização de Prateleiras',
    category: 'satisfying',
    description: 'Jogo de demonstração: organize itens em prateleiras. Metadado fictício.',
    provider: 'demo',
    assets: {
      thumbnailUrl: '',
      iframeUrl: '',
    },
    permissions: { ...basePermission, approvalStatus: 'pending' },
    controls: ['touch', 'mouse'],
    estimatedSizeKb: 150,
  },
  {
    id: 'demo-002',
    title: 'Classificação de Blocos de Cor',
    category: 'sort-puzzle',
    description: 'Jogo de demonstração: classifique blocos por cor. Metadado fictício.',
    provider: 'demo',
    assets: {
      thumbnailUrl: '',
      iframeUrl: '',
    },
    permissions: { ...basePermission, approvalStatus: 'pending' },
    controls: ['touch', 'mouse'],
    estimatedSizeKb: 200,
  },
  {
    id: 'demo-003',
    title: 'Queda de Blocos',
    category: 'physics',
    description: 'Jogo de demonstração: blocos sob gravidade. Metadado fictício.',
    provider: 'demo',
    assets: {
      thumbnailUrl: '',
      iframeUrl: '',
    },
    permissions: { ...basePermission, approvalStatus: 'pending' },
    controls: ['touch', 'mouse'],
    estimatedSizeKb: 180,
  },
  {
    id: 'demo-004',
    title: 'Oficina de Montagem',
    category: 'mini-simulation',
    description: 'Jogo de demonstração: monte peças simples. Metadado fictício.',
    provider: 'demo',
    assets: {
      thumbnailUrl: '',
      iframeUrl: '',
    },
    permissions: { ...basePermission, approvalStatus: 'pending' },
    controls: ['touch', 'mouse', 'keyboard'],
    estimatedSizeKb: 220,
  },
];

export const demoCategories = [
  { key: 'satisfying', label: 'Satisfying' },
  { key: 'sort-puzzle', label: 'Sort & Puzzle' },
  { key: 'physics', label: 'Physics' },
  { key: 'mini-simulation', label: 'Mini Simulation' },
];
