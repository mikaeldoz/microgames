/**
 * Catalogo de jogos externos aprovados (open source, hospedados por nos).
 * Carregado a partir de public/games/catalog.index.json, gerado pelo script
 * de incorporacao. Cada jogo e um pacote isolado em public/games/<slug>/.
 */

import type { Game } from '../types';
import { getGamesOrigin } from '../lib/gameOrigin';
import catalogData from './externalCatalogIndex.json';

interface CatalogGame {
  id: string;
  name: string;
  category: string;
  categoryLabel?: string;
  developer: string;
  source: string;
  sourceSlug: string;
  sourceRepository: string;
  sourceCommit: string;
  license: string;
  permissions: {
    selfHosting: boolean;
    modification: boolean;
    commercial: boolean;
    advertising: boolean;
    premium: boolean;
    mobileApp: boolean;
  };
  supportsTouch: boolean;
  supportsKeyboard: boolean;
  supportsMouse: boolean;
  approvalStatus: string;
}

const externalCatalog: Record<string, Game> = {};

function loadCatalog(): void {
  const raw = catalogData as { games: Array<Record<string, unknown>> };
  const games: CatalogGame[] = (raw.games ?? []).map((g) => {
    const perms = (g.permissions ?? {}) as Record<string, unknown>;
    return {
      id: String(g.id ?? ''),
      name: String(g.name ?? ''),
      category: String(g.category ?? ''),
      categoryLabel: g.categoryLabel ? String(g.categoryLabel) : undefined,
      developer: String(g.developer ?? ''),
      source: String(g.source ?? ''),
      sourceSlug: String(g.sourceSlug ?? ''),
      sourceRepository: String(g.sourceRepository ?? ''),
      sourceCommit: String(g.sourceCommit ?? ''),
      license: String(g.license ?? ''),
      permissions: {
        selfHosting: Boolean(perms.selfHosting ?? true),
        modification: Boolean(perms.modification ?? true),
        commercial: Boolean(perms.commercial ?? true),
        advertising: Boolean(perms.advertising ?? true),
        premium: Boolean(perms.premium ?? true),
        mobileApp: Boolean(perms.mobileApp ?? true),
      },
      supportsTouch: Boolean(g.supportsTouch ?? true),
      supportsKeyboard: Boolean(g.supportsKeyboard ?? true),
      supportsMouse: Boolean(g.supportsMouse ?? true),
      approvalStatus: String(g.approvalStatus ?? ''),
    };
  });

  for (const g of games) {
    if (g.approvalStatus !== 'APPROVED') continue;

    const category = g.category as Game['category'];
    const relativePath = `games/${g.sourceSlug}/index.html`;
    const resolvedUrl = new URL(relativePath, getGamesOrigin()).href;

    externalCatalog[g.id] = {
      id: g.id,
      title: g.name,
      category,
      description: `${g.name} — ${g.categoryLabel || g.category}. Jogo open source (${g.license}) de ${g.developer}, hospedado por nos.`,
      provider: 'external',
      providerGameId: g.sourceSlug,
      assets: {
        thumbnailUrl: '',
        iframeUrl: resolvedUrl,
      },
      permissions: {
        provider_managed_ads: false,
        platform_ads_allowed: g.permissions.advertising ?? true,
        ad_free_allowed: g.permissions.premium ?? true,
        web_allowed: g.permissions.selfHosting ?? true,
        android_allowed: g.permissions.mobileApp ?? true,
        ios_allowed: g.permissions.mobileApp ?? true,
        source: `open source — ${g.source} (${g.sourceRepository}), licenca ${g.license}`,
        approvalStatus: g.approvalStatus as Game['permissions']['approvalStatus'],
      },
      controls: (() => {
        const c: Array<'touch' | 'mouse' | 'keyboard'> = [];
        if (g.supportsTouch) c.push('touch');
        if (g.supportsMouse) c.push('mouse');
        if (g.supportsKeyboard) c.push('keyboard');
        return c;
      })(),
      estimatedSizeKb: undefined,
    };
  }
}

loadCatalog();

export function getExternalGames(): Game[] {
  return Object.values(externalCatalog);
}

export function getExternalGameById(id: string): Game | undefined {
  return externalCatalog[id];
}

export function getExternalGamesCount(): number {
  return Object.keys(externalCatalog).length;
}
